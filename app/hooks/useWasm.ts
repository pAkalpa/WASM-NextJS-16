"use client";

import { useCallback, useEffect, useState } from "react";
import type { InitInput, InitOutput } from "@/wasms/hw_wasm/hw_wasm";
import init from "@/wasms/hw_wasm/hw_wasm";

export default function useWasm() {
  const [wasmModule, setWasmModule] = useState<InitOutput | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const initWasm = useCallback(async (input?: InitInput) => {
    try {
      const wasm: InitOutput = await init(input);
      setWasmModule(wasm);
      setReady(true);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : String(e);
      if (!message.startsWith("Using exceptions for control flow,")) {
        setError(e instanceof Error ? e : new Error(message));
        setReady(false);
      } else {
        setReady(true);
      }
    }
  }, []);

  useEffect(() => {
    // Only initialize on the client
    if (typeof window !== "undefined") {
      // schedule initialization asynchronously to avoid calling setState synchronously within the effect
      Promise.resolve().then(() => {
        initWasm();
      });
    }
  }, [initWasm]);

  return { wasmModule, init: initWasm, ready, error } as const;
}
