import { ConvexReactClient } from "convex/react";
import { sessionsApi } from "./api";
import {
  ensureParticipantToken,
  newSessionId,
  randomToken,
  readCredentials,
  saveCredentials,
} from "./credentials";
import { validateManifest } from "./rules";
import type { LiveTransport } from "./types";
import { convexRequest, normalizeConvexError } from "./errors";

export function createConvexTransport(
  url: string,
  namespace: string,
): LiveTransport {
  const parsed = new URL(url);
  if (
    !["http:", "https:"].includes(parsed.protocol) ||
    parsed.username ||
    parsed.password ||
    parsed.search ||
    parsed.hash ||
    parsed.pathname !== "/"
  )
    throw new Error("La URL del servidor en vivo no es válida.");
  const client = new ConvexReactClient(parsed.origin, {
    unsavedChangesWarning: false,
  });
  return {
    mode: "convex",
    async createSession(input) {
      validateManifest(input);
      const sessionId = newSessionId();
      const presenterKey = randomToken();
      // Save before the mutation: reconnects or a refresh must not lose ownership.
      saveCredentials(namespace, sessionId, { presenterKey });
      return convexRequest(
        client.mutation(sessionsApi.create, {
          namespace,
          sessionId,
          presenterKey,
          ...input,
        }),
      );
    },
    subscribe(sessionId, next, error, options) {
      let stopWatch = () => {};
      let timeout: ReturnType<typeof setTimeout> | undefined;
      let disposed = false;
      const subscribe = () => {
        stopWatch();
        if (timeout) clearTimeout(timeout);
        try {
          const watch = client.watchQuery(sessionsApi.snapshot, {
            namespace,
            sessionId,
            ...(options?.publicOnly
              ? {}
              : readCredentials(namespace, sessionId)),
          });
          const deliver = () => {
            if (disposed) return;
            try {
              const value = watch.localQueryResult();
              if (value !== undefined) {
                if (timeout) clearTimeout(timeout);
                next(value);
              }
            } catch (reason) {
              if (timeout) clearTimeout(timeout);
              error(normalizeConvexError(reason));
            }
          };
          timeout = setTimeout(
            () =>
              error(
                new Error(
                  "No pudimos conectar con el servidor en vivo. Revisa tu conexión y vuelve a intentar.",
                ),
              ),
            12000,
          );
          stopWatch = watch.onUpdate(deliver);
          deliver();
        } catch (reason) {
          error(normalizeConvexError(reason));
        }
      };
      subscribe();
      const onStorage = () => subscribe();
      // Projections stay public even when a moderator logs in in another tab.
      if (!options?.publicOnly) {
        window.addEventListener("devin-slides-credentials-changed", subscribe);
        window.addEventListener("storage", onStorage);
      }
      return () => {
        disposed = true;
        stopWatch();
        if (timeout) clearTimeout(timeout);
        window.removeEventListener("devin-slides-credentials-changed", subscribe);
        window.removeEventListener("storage", onStorage);
      };
    },
    async join(sessionId) {
      const participantToken = ensureParticipantToken(namespace, sessionId);
      await convexRequest(
        client.mutation(sessionsApi.join, {
          namespace,
          sessionId,
          participantToken,
        }),
      );
    },
    async update(sessionId, action) {
      const { presenterKey } = readCredentials(namespace, sessionId);
      if (!presenterKey)
        throw new Error("Solo el presentador puede controlar esta sesión.");
      await convexRequest(
        client.mutation(sessionsApi.update, {
          namespace,
          sessionId,
          presenterKey,
          action,
        }),
      );
    },
    async vote(sessionId, optionIds, slideSlug) {
      const { participantToken } = readCredentials(namespace, sessionId);
      if (!participantToken)
        throw new Error("Únete a la sesión antes de responder.");
      await convexRequest(
        client.mutation(sessionsApi.vote, {
          namespace,
          sessionId,
          participantToken,
          slideSlug,
          optionIds,
        }),
      );
    },
    close() {
      void client.close();
    },
  };
}
