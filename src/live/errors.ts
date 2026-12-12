import { ConvexError } from "convex/values";

export function normalizeConvexError(reason: unknown): Error {
  if (reason instanceof ConvexError && typeof reason.data === "string") return new Error(reason.data);
  const message = reason instanceof Error ? reason.message : String(reason);
  if (/could not find public function|function.*not found|no function registered/i.test(message)) {
    return new Error("El servidor en vivo no tiene las funciones de la presentación. Revisa el README del proyecto.");
  }
  if (/network|fetch|websocket|connection|connect|offline|timed? ?out/i.test(message)) {
    return new Error("No pudimos conectar con el servidor en vivo. Revisa tu conexión y vuelve a intentar.");
  }
  return new Error("El servidor en vivo no pudo completar esta acción. Vuelve a intentar.");
}

export async function convexRequest<T>(request: Promise<T>): Promise<T> {
  try { return await request; }
  catch (reason) { throw normalizeConvexError(reason); }
}
