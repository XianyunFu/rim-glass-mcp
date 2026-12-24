export class RimGlassError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RimGlassError";
  }
}

export function friendlyMessage(error: unknown): string {
  if (error instanceof RimGlassError) return error.message;
  if (error instanceof Error && error.message) {
    return `出了点状况：${error.message}。可以换一组参数，或先看 glass_preset 里的预设。`;
  }
  return "出了点状况。可以换一组参数，或先看 glass_preset 里的预设。";
}
