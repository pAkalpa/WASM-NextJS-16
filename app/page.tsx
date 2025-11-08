"use client";
import { useState } from "react";
import useWasm from "./hooks/useWasm";
import { set_global_text, get_global_text } from "@/wasms/hw_wasm/hw_wasm";
// import { add } from "@/wasms/hw_wasm/hw_wasm";

export default function Home() {
  const { ready, error } = useWasm();
  const [text, setText] = useState(() =>
    ready ? get_global_text() : "Hello, Zygno!"
  );

  const updateText = () => {
    if (ready) {
      set_global_text(text);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-zinc-900 via-blue-900 to-zinc-900">
      <main className="flex flex-col items-center justify-center w-full max-w-4xl px-8 py-16">
        <div className="w-full bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl p-8 space-y-8 border border-zinc-200 dark:border-zinc-800">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold bg-linear-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              WASM Playground
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400">
              Interact with WebAssembly in the browser
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 text-red-500">
              <p>Error: {error.message}</p>
            </div>
          )}

          {/* Status Indicator */}
          <div className="flex items-center justify-center gap-2 text-sm">
            <div
              className={`w-3 h-3 rounded-full ${
                ready ? "bg-green-500" : "bg-red-500"
              } animate-pulse`}
            ></div>
            <span className="text-zinc-600 dark:text-zinc-400">
              {ready ? "WASM Ready" : "Loading..."}
            </span>
          </div>

          {/* Input Section */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              Text Input
            </label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter your text here..."
            />
          </div>

          {/* Action Button */}
          <button
            onClick={updateText}
            disabled={!ready}
            className="w-full px-6 py-3 bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 disabled:from-zinc-400 disabled:to-zinc-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100"
          >
            Update Text in WASM
          </button>

          {/* Canvas Section */}
          <div className="bg-zinc-100 dark:bg-zinc-800 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700">
            <canvas
              className="w-full h-96 block"
              style={{
                display: "block",
              }}
            ></canvas>
          </div>

          {/* Footer Info */}
          <div className="text-center text-xs text-zinc-500 dark:text-zinc-400 space-y-1 border-t border-zinc-200 dark:border-zinc-700 pt-6">
            <p>WebAssembly Integration Demo</p>
            <p>Using Rust + wasm-bindgen</p>
          </div>
        </div>
      </main>
    </div>
  );
}
