# WASM + Next.js Example (hw_wasm_web)

This repository demonstrates integrating a Rust WebAssembly (WASM) crate into a Next.js 16 app. The Rust crate (`hw_wasm`) builds a small WASM module (exporting `add` and `greet`) which is consumed from the Next.js app via a tiny client hook (`app/hooks/useWasm.ts`). The built WASM package is shipped under `wasms/hw_wasm` and imported as an ESM initializer.

## Highlights

- Rust (wasm-bindgen) -> WebAssembly
- Next.js 16 (app router) frontend
- Simple `useWasm` client hook that initializes the generated WASM package
- Example exports: `add(left: bigint, right: bigint)` and `greet(name: string)`

## Repository layout

- `app/` — Next.js app (React + app router). See `app/hooks/useWasm.ts` for initialization helpers.
- `hw_wasm/` — Rust crate that produces the WASM binary using `wasm-bindgen` (and compatible with `wasm-pack`).
- `wasms/hw_wasm/` — Generated JS/WASM artifacts (the result of the build). Contains `hw_wasm.js`, `hw_wasm_bg.wasm`, and type definitions.
- `public/` — Next.js public/static assets (not used for wasm in this project; wasm artifacts live under `wasms/` and are imported via ESM).

## Quick overview of what the Rust module exposes

From `hw_wasm/src/lib.rs` the crate exposes two functions via `#[wasm_bindgen]`:

- `pub fn add(left: u64, right: u64) -> u64` — adds two 64-bit unsigned integers (the generated JS wrapper returns/accepts BigInt).
- `pub fn greet(name: &str)` — calls the browser `alert` with a Hello message.

The generated JS wrapper exposes these as `add(left: bigint, right: bigint)` and `greet(name: string)` and provides a default export `init` to initialize the module.

## Requirements

- Node (v18+ recommended) and pnpm (this project uses pnpm; npm/yarn work too but commands below use `pnpm`).
- Rust toolchain (stable) with `wasm32-unknown-unknown` target.
- `wasm-pack` (recommended) OR `wasm-bindgen-cli` (if you prefer a manual cargo + wasm-bindgen step).

Install required tools (example):

```bash
# Node + pnpm (if not already installed)
# (on many systems) npm i -g pnpm

# Rust (from https://rustup.rs)

# wasm-pack (recommended)
cargo install wasm-pack

# (optional) wasm-bindgen-cli
cargo install wasm-bindgen-cli
```

## Build & run (development)

1.Install Node deps

```bash
pnpm install
```

2.Build the WASM package (this command exists in `package.json`):

```bash
pnpm build:wasm
# This runs: cd hw_wasm && wasm-pack build --target web --out-dir ../wasms/hw_wasm
```

3.Start Next.js in dev mode

```bash
pnpm dev
# Visit http://localhost:3000
```

Notes:

- The `build:wasm` script uses `wasm-pack` to produce a web-targeted package in `wasms/hw_wasm` so the app can import it as an ES module.
- If you prefer `wasm-bindgen` directly you can `cargo build --release --target wasm32-unknown-unknown` then run `wasm-bindgen` on the produced `.wasm` to emit the JS glue and types.

## Production build

```bash
pnpm build
pnpm start
```

The `build` script runs `pnpm build:wasm` first, then `next build` so that the final production bundle includes the wasm artifacts.

## Example usage in the app

The project includes a client hook at `app/hooks/useWasm.ts` that initializes the generated package. Typical usage from a client component:

```tsx
"use client";
import useWasm from "@/hooks/useWasm";
import { add, greet } from "@/wasms/hw_wasm/hw_wasm";

export default function Demo() {
 const { wasmModule, ready } = useWasm();

 if (!ready || !wasmModule) return <div>Loading WASM…</div>;

 const sum = add(BigInt(2), BigInt(3)); // returns BigInt
 greet("World");

 return <div>2 + 3 = {String(sum)}</div>;
}
```

Notes:

- `add` uses 64-bit integers and the JS wrapper maps those to `BigInt` values.
- `greet` triggers a browser `alert` (as implemented in the crate).

## Running Rust tests

From the `hw_wasm` directory:

```bash
cd hw_wasm
cargo test
```

## Troubleshooting

- If the browser warns that WebAssembly failed to instantiate because of MIME types, ensure the server serves `.wasm` with `application/wasm`. The generated JS wrapper will fall back to a slower instantiation and print a helpful warning (see `wasms/hw_wasm/hw_wasm.js`).
- If `wasm-pack` is not installed, either install it via `cargo install wasm-pack` or follow the `wasm-bindgen` manual flow.

## Development tips & next steps

- Add more examples in the Next.js UI that call into WASM to demonstrate performance/interop patterns.
- Expand the Rust crate with additional exported functions and keep type definitions in sync.

## License

MIT License. See LICENSE file for details.
