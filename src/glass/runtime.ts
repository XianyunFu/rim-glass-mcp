/** Browser runtime shared by generated snippets, components, and preview.html. */
export const GLASS_RUNTIME = String.raw`
(function (root) {
  var NEUTRAL = 128;

  function roundedRectSdf(x, y, width, height, radius) {
    var halfW = width / 2;
    var halfH = height / 2;
    var r = Math.max(0, Math.min(radius, halfW, halfH));
    var px = Math.abs(x - halfW) - (halfW - r);
    var py = Math.abs(y - halfH) - (halfH - r);
    var ox = Math.max(px, 0);
    var oy = Math.max(py, 0);
    return Math.hypot(ox, oy) + Math.min(Math.max(px, py), 0) - r;
  }

  function outwardNormal(x, y, width, height, radius) {
    var dx = roundedRectSdf(x + 1, y, width, height, radius) - roundedRectSdf(x - 1, y, width, height, radius);
    var dy = roundedRectSdf(x, y + 1, width, height, radius) - roundedRectSdf(x, y - 1, width, height, radius);
    var length = Math.hypot(dx, dy) || 1;
    return { nx: dx / length, ny: dy / length };
  }

  function rimStrength(inset, bevel) {
    if (inset <= 0 || inset >= bevel || bevel <= 0) return 0;
    var t = 1 - inset / bevel;
    return t * t;
  }

  function fillDisplacementMap(width, height, radius, bevel) {
    var w = Math.max(1, Math.round(width));
    var h = Math.max(1, Math.round(height));
    var data = new Uint8ClampedArray(w * h * 4);
    var rim = Math.max(1, Math.min(bevel, Math.min(w, h) / 2));
    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        var inset = -roundedRectSdf(x + 0.5, y + 0.5, w, h, radius);
        var i = (y * w + x) * 4;
        var red = NEUTRAL;
        var green = NEUTRAL;
        var blue = 0;
        if (inset > 0 && inset < rim) {
          var n = outwardNormal(x + 0.5, y + 0.5, w, h, radius);
          var strength = rimStrength(inset, rim);
          red = NEUTRAL - n.nx * strength * 127;
          green = NEUTRAL - n.ny * strength * 127;
          blue = Math.round(strength * 255);
        }
        data[i] = red;
        data[i + 1] = green;
        data[i + 2] = blue;
        data[i + 3] = 255;
      }
    }
    return { width: w, height: h, data: data };
  }

  function mapToDataUrl(map) {
    var canvas = document.createElement("canvas");
    canvas.width = map.width;
    canvas.height = map.height;
    var ctx = canvas.getContext("2d");
    if (!ctx) return "";
    var image = ctx.createImageData(map.width, map.height);
    image.data.set(map.data);
    ctx.putImageData(image, 0, 0);
    return canvas.toDataURL("image/png");
  }

  function supportsSvgBackdrop() {
    var ua = navigator.userAgent || "";
    var chromium = /Chrome|Chromium|Edg|OPR/.test(ua) && !/Firefox/.test(ua);
    var safari = /Safari/.test(ua) && !/Chrome|Chromium|Edg|OPR/.test(ua);
    if (safari) return false;
    return chromium && typeof CSS !== "undefined" && CSS.supports("backdrop-filter", "blur(1px)");
  }

  function ensureHost() {
    var host = document.getElementById("rim-glass-defs");
    if (host) return host;
    host = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    host.setAttribute("id", "rim-glass-defs");
    host.setAttribute("aria-hidden", "true");
    host.setAttribute("width", "0");
    host.setAttribute("height", "0");
    host.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
    var defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    host.appendChild(defs);
    document.body.appendChild(host);
    return host;
  }

  var serial = 0;
  var records = typeof WeakMap === "function" ? new WeakMap() : null;

  function readNumber(el, name, fallback) {
    var raw = el.style.getPropertyValue(name) || getComputedStyle(el).getPropertyValue(name);
    var value = parseFloat(raw);
    return Number.isFinite(value) ? value : fallback;
  }

  function opticsOf(el, fallback) {
    return {
      radius: readNumber(el, "--rim-glass-radius", fallback.radius),
      refraction: readNumber(el, "--rim-glass-refraction", fallback.refraction),
      bevel: readNumber(el, "--rim-glass-bevel", fallback.bevel),
      blur: readNumber(el, "--rim-glass-blur", fallback.blur),
      dispersion: readNumber(el, "--rim-glass-dispersion", fallback.dispersion),
      saturate: readNumber(el, "--rim-glass-saturate", fallback.saturate)
    };
  }

  function buildFilter(id) {
    var ns = "http://www.w3.org/2000/svg";
    var filter = document.createElementNS(ns, "filter");
    filter.setAttribute("id", id);
    filter.setAttribute("filterUnits", "userSpaceOnUse");
    filter.setAttribute("primitiveUnits", "userSpaceOnUse");
    filter.setAttribute("x", "0");
    filter.setAttribute("y", "0");
    filter.setAttribute("width", "100");
    filter.setAttribute("height", "100");
    filter.setAttribute("color-interpolation-filters", "sRGB");

    var image = document.createElementNS(ns, "feImage");
    image.setAttribute("result", "map");
    image.setAttribute("preserveAspectRatio", "none");
    image.setAttribute("width", "100%");
    image.setAttribute("height", "100%");

    var soft = document.createElementNS(ns, "feGaussianBlur");
    soft.setAttribute("in", "SourceGraphic");
    soft.setAttribute("stdDeviation", "0.45");
    soft.setAttribute("result", "soft");

    var maps = [0, 1, 2].map(function (index) {
      var node = document.createElementNS(ns, "feDisplacementMap");
      node.setAttribute("in", "soft");
      node.setAttribute("in2", "map");
      node.setAttribute("xChannelSelector", "R");
      node.setAttribute("yChannelSelector", "G");
      node.setAttribute("result", "shift" + index);
      return node;
    });

    filter.appendChild(image);
    filter.appendChild(soft);
    maps.forEach(function (node) { filter.appendChild(node); });

    var matrices = [
      ["shift0", "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0", "red"],
      ["shift1", "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0", "green"],
      ["shift2", "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0", "blue"]
    ];
    matrices.forEach(function (item) {
      var matrix = document.createElementNS(ns, "feColorMatrix");
      matrix.setAttribute("in", item[0]);
      matrix.setAttribute("type", "matrix");
      matrix.setAttribute("values", item[1]);
      matrix.setAttribute("result", item[2]);
      filter.appendChild(matrix);
    });

    var rg = document.createElementNS(ns, "feComposite");
    rg.setAttribute("in", "red");
    rg.setAttribute("in2", "green");
    rg.setAttribute("operator", "arithmetic");
    rg.setAttribute("k2", "1");
    rg.setAttribute("k3", "1");
    rg.setAttribute("result", "rg");

    var rgb = document.createElementNS(ns, "feComposite");
    rgb.setAttribute("in", "rg");
    rgb.setAttribute("in2", "blue");
    rgb.setAttribute("operator", "arithmetic");
    rgb.setAttribute("k2", "1");
    rgb.setAttribute("k3", "1");

    filter.appendChild(rg);
    filter.appendChild(rgb);
    return { filter: filter, image: image, maps: maps };
  }

  function refresh(el, fallback) {
    var record = records && records.get(el);
    if (!record) return;
    var rect = el.getBoundingClientRect();
    var width = Math.round(rect.width);
    var height = Math.round(rect.height);
    if (width < 8 || height < 8) return;
    var optics = opticsOf(el, fallback);
    var radius = Math.max(0, Math.min(optics.radius, width / 2, height / 2));
    var bevel = Math.max(6, Math.min(optics.bevel, Math.min(width, height) / 2));
    var pad = Math.ceil(Math.max(0, optics.refraction) * 1.35 + 8);
    record.filter.setAttribute("x", String(-pad));
    record.filter.setAttribute("y", String(-pad));
    record.filter.setAttribute("width", String(width + pad * 2));
    record.filter.setAttribute("height", String(height + pad * 2));
    record.image.setAttribute("x", "0");
    record.image.setAttribute("y", "0");
    record.image.setAttribute("width", String(width));
    record.image.setAttribute("height", String(height));
    var key = width + "x" + height + "x" + radius.toFixed(1) + "x" + bevel.toFixed(1);
    if (record.key !== key) {
      record.image.setAttribute("href", mapToDataUrl(fillDisplacementMap(width, height, radius, bevel)));
      record.key = key;
    }
    var base = Math.max(0, optics.refraction) * 2;
    var spread = Math.max(0, optics.dispersion) * 0.18;
    var scales = [base * (1 + spread), base, base * (1 - spread)];
    record.maps.forEach(function (node, index) {
      node.setAttribute("scale", String(scales[index]));
    });
    var frost = "blur(" + Math.max(optics.blur, 12) + "px) saturate(" + optics.saturate + ")";
    var live = supportsSvgBackdrop()
      ? "url(#" + record.id + ") blur(" + Math.max(0, optics.blur) + "px) saturate(" + optics.saturate + ")"
      : frost;
    el.style.setProperty("--rim-glass-filter", live);
    el.style.backdropFilter = live;
    el.style.webkitBackdropFilter = live;
  }

  function attach(el, fallback) {
    if (!el || (records && records.get(el))) {
      refresh(el, fallback);
      return;
    }
    var host = ensureHost();
    var defs = host.querySelector("defs");
    var id = "rim-glass-lens-" + (++serial);
    var built = buildFilter(id);
    defs.appendChild(built.filter);
    var observer = new ResizeObserver(function () { refresh(el, fallback); });
    observer.observe(el);
    if (records) records.set(el, { id: id, filter: built.filter, image: built.image, maps: built.maps, observer: observer, key: "" });
    el.classList.add("rim-glass-lens");
    refresh(el, fallback);
  }

  function mount(selector, fallback) {
    var nodes = document.querySelectorAll(selector);
    for (var i = 0; i < nodes.length; i++) attach(nodes[i], fallback);
  }

  root.RimGlass = {
    attach: attach,
    mount: mount,
    refresh: refresh,
    supportsSvgBackdrop: supportsSvgBackdrop,
    fillDisplacementMap: fillDisplacementMap
  };
})(window);
`;
