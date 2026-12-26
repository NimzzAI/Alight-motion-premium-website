import { createFileRoute } from "@tanstack/react-router";

import {
  getTestimonialsSnapshot,
  subscribeTestimonials,
} from "@/lib/testimonials.functions";

export const Route = createFileRoute("/api/testimonials-stream")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const encoder = new TextEncoder();

        const stream = new ReadableStream({
          start(controller) {
            let closed = false;
            let lastSeenId: string | undefined;

            const safeSend = (event: string, data: unknown) => {
              if (closed) return;
              try {
                controller.enqueue(
                  encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`),
                );
              } catch {
                closed = true;
              }
            };

            const initial = getTestimonialsSnapshot(true);
            lastSeenId = initial.records[0]?.id;
            safeSend("init", initial);

            const unsubscribe = subscribeTestimonials((payload) => {
              lastSeenId = payload.record.id;
              safeSend("activation", payload);
            });

            // Cross-worker file check every 2.5s so real activations in another instance still stream live
            const syncInterval = setInterval(() => {
              if (closed) return;
              const snap = getTestimonialsSnapshot(true);
              const latest = snap.records[0];
              if (latest && latest.id !== lastSeenId) {
                lastSeenId = latest.id;
                safeSend("activation", {
                  record: latest,
                  totalCount: snap.totalCount,
                  serverTime: snap.serverTime,
                });
              }
            }, 2500);

            const heartbeatInterval = setInterval(() => {
              safeSend("heartbeat", { ts: new Date().toISOString() });
            }, 15000);

            const cleanup = () => {
              if (closed) return;
              closed = true;
              clearInterval(syncInterval);
              clearInterval(heartbeatInterval);
              unsubscribe();
              try {
                controller.close();
              } catch {
                // already closed
              }
            };

            request.signal.addEventListener("abort", cleanup, { once: true });
          },
        });

        return new Response(stream, {
          headers: {
            "Content-Type": "text/event-stream; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
            Connection: "keep-alive",
            "X-Accel-Buffering": "no",
          },
        });
      },
    },
  },
});
