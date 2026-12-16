import type { WebProvider } from "@tilawa/core/web";

const q = new URLSearchParams(location.search);

export const ENGINE_CONFIG = {
  // Phase 1: lite (~25 MB). Later phases: expose a UI toggle. `?tier=full` works now for testing.
  tier: (q.get("tier") === "full" ? "full" : "lite") as "full" | "lite",
  // Single-threaded: works on GitHub Pages / iPad Safari without cross-origin isolation.
  threads: 1,
  providers: ["wasm"] as WebProvider[],
  // Fallback if tilawa.dev doesn't host this onnxruntime-web version: add ?wasm=cdn
  wasmPaths:
    q.get("wasm") === "cdn"
      ? "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.24.2/dist/"
      : undefined,
};

export const CHUNK_SECONDS = 0.32; // audio file feed size
