// Base URL env se — localhost hardcode mat karna production me.
// Vite:  VITE_COMPILER_API=https://api.uncodemy.com
// CRA:   REACT_APP_COMPILER_API=...

const BASE =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_COMPILER_API) ||
  (typeof process !== "undefined" && process.env?.REACT_APP_COMPILER_API) ||
  "";

const DEFAULT_POLL_MS = 400;
const MAX_POLL_MS = 2000;       // backoff cap agar job lambi chale
const MAX_WAIT_MS = 30_000;     // total budget — is se zyada latka to client hi timeout maan le

function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    if (signal) {
      signal.addEventListener(
        "abort",
        () => {
          clearTimeout(t);
          reject(new DOMException("Aborted", "AbortError"));
        },
        { once: true },
      );
    }
  });
}

export async function runCode({ language, code, stdin, signal }) {
  const submitRes = await fetch(`${BASE}/api/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ language, code, stdin }),
    signal,
  });

  let submitData;
  try {
    submitData = await submitRes.json();
  } catch {
    throw new Error(`Server ne invalid response bheja (HTTP ${submitRes.status}).`);
  }

  if (submitRes.status === 429) {
    throw new Error(submitData.message || "Bahut zyada requests. Ek minute baad try karo.");
  }
  if (submitRes.status === 503) {
    throw new Error(submitData.message || "Server abhi busy hai. Thodi der me try karo.");
  }
  if (!submitRes.ok || submitData.status !== "queued" || !submitData.jobId) {
    throw new Error(submitData.message || `Job submit nahi hua (HTTP ${submitRes.status}).`);
  }

  const { jobId } = submitData;
  let pollAfterMs = submitData.pollAfterMs || DEFAULT_POLL_MS;
  const deadline = Date.now() + MAX_WAIT_MS;

  // ---- poll loop: /run ka 202 sirf "queued" batata hai, asli result
  // /run/:jobId se milta hai jab tak status "done" ya "error" na ho jaye.
  while (true) {
    await sleep(pollAfterMs, signal);

    const pollRes = await fetch(`${BASE}/api/run/${jobId}`, { signal });

    let data;
    try {
      data = await pollRes.json();
    } catch {
      throw new Error(`Server ne invalid response bheja (HTTP ${pollRes.status}).`);
    }

    if (pollRes.status === 429) {
      throw new Error(data.message || "Bahut zyada requests. Ek minute baad try karo.");
    }

    if (!pollRes.ok && data.status !== "error") {
      throw new Error(data.message || `Job lookup fail (HTTP ${pollRes.status}).`);
    }

    if (data.status === "done" || data.status === "error") {
      // runStatus batata hai code ka kya hua (success | compile_error | timeout | ...)
      const isSuccess = data.status === "done" && data.runStatus === "success";
      return {
        httpOk: true,
        status: isSuccess ? "success" : "error",
        runStatus: data.runStatus,
        stdout: data.stdout ?? "",
        stderr: data.stderr ?? "",
        exitCode: data.exitCode ?? null,
        truncated: Boolean(data.truncated),
      };
    }

    // waiting / active / delayed — chalte raho, backoff thoda badhao
    pollAfterMs = Math.min(pollAfterMs * 1.4, MAX_POLL_MS);

    if (Date.now() > deadline) {
      throw new Error("Execution timeout — job bahut lamba chal raha hai.");
    }
  }
}

export default runCode;