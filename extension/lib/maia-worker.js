// Runs the Maia 3 network with ONNX Runtime Web (wasm, single thread) off the page's main thread.
let session = null;
onmessage = async (e) => {
  const m = e.data;
  try {
    if (m.t === "init") {
      importScripts(m.base + "lib/ort/ort.wasm.min.js");
      ort.env.wasm.numThreads = 1;
      ort.env.wasm.proxy = false;
      ort.env.wasm.wasmPaths = { mjs: m.base + "lib/ort/ort-wasm-simd-threaded.mjs", wasm: m.wasm };
      const buf = await (await fetch(m.model)).arrayBuffer();
      session = await ort.InferenceSession.create(new Uint8Array(buf), { executionProviders: ["wasm"], graphOptimizationLevel: "basic" });
      postMessage({ id: m.id, ok: true });
    } else if (m.t === "run") {
      const out = await session.run({
        tokens: new ort.Tensor("float32", m.tokens, [1, 64, 12]),
        elo_self: new ort.Tensor("float32", Float32Array.of(m.eloSelf), [1]),
        elo_oppo: new ort.Tensor("float32", Float32Array.of(m.eloOppo), [1]),
      });
      postMessage({ id: m.id, move: out.logits_move.data, value: out.logits_value.data });
    }
  } catch (err) { postMessage({ id: m.id, error: String(err && err.message || err) }); }
};
