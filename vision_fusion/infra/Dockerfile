# syntax=docker/dockerfile:1
FROM rust:1.75 as builder
WORKDIR /app
COPY vision_fusion/renderer .
RUN rustup target add wasm32-unknown-unknown
RUN cargo build --release --target wasm32-unknown-unknown

FROM wasmedge/wasmedge:latest
COPY --from=builder /app/target/wasm32-unknown-unknown/release/vf_renderer.wasm /app/vf_renderer.wasm
CMD ["wasmedge", "--dir", ".:/app", "/app/vf_renderer.wasm"]
