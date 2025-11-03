"use client";
import useWasm from "./hooks/useWasm";
import { greet, add } from "@/wasms/hw_wasm/hw_wasm";

export default function Home() {
  const { ready } = useWasm();

  const helloHandler = () => {
    if (ready) {
      const result = add(BigInt(40), BigInt(2));
      console.log("WASM add result:", result.toString());
      greet("World");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <button onClick={helloHandler}>Hello</button>
      </main>
    </div>
  );
}
