import { deflateSync } from "node:zlib";
import type { LensMap } from "./displacement.js";

const SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}

function crc32(bytes: Buffer): number {
  let c = 0xffffffff;
  for (const byte of bytes) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Buffer): Buffer {
  const header = Buffer.alloc(8);
  header.writeUInt32BE(data.length, 0);
  header.write(type, 4, 4, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([header.subarray(4), data])), 0);
  return Buffer.concat([header, data, crc]);
}

/** Encode an RGBA lens map as a PNG data URL. No canvas, no native modules. */
export function mapToDataUrl(map: LensMap): string {
  const stride = map.width * 4;
  const raw = Buffer.alloc((stride + 1) * map.height);
  for (let y = 0; y < map.height; y++) {
    const dest = y * (stride + 1);
    raw[dest] = 0;
    Buffer.from(map.data.buffer, map.data.byteOffset + y * stride, stride).copy(raw, dest + 1);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(map.width, 0);
  ihdr.writeUInt32BE(map.height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const png = Buffer.concat([
    SIGNATURE,
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  return `data:image/png;base64,${png.toString("base64")}`;
}
