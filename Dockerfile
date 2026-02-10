# -------------------------
# Vaihe 1: Perusta
# -------------------------
FROM oven/bun:1.3.8-alpine AS base

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# -------------------------
# Vaihe 2: Kokoaja
# -------------------------
FROM base AS builder

COPY svelte.config.js vite.config.ts tsconfig.json ./
COPY drizzle.config.ts ./
COPY drizzle ./drizzle
COPY static ./static
COPY src ./src

ARG PORT
ARG DATABASE_PATH
ENV NODE_ENV=preview \
    PORT=${PORT} \
    DATABASE_PATH=${DATABASE_PATH}

RUN mkdir -p /data && bun run -b build

# -------------------------
# Vaihe 3: Tuotantoriippuvuudet
# -------------------------
FROM oven/bun:1.3.8-alpine AS prod-deps

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --production --frozen-lockfile --no-cache

# -------------------------
# Vaihe 4: Lopullinen tuotantokuva
# -------------------------
FROM oven/bun:1.3.8-alpine AS production

WORKDIR /app

COPY litestream.yaml /etc/litestream.yaml
COPY entrypoint.sh /entrypoint.sh

COPY --from=builder /app/build ./build
COPY --from=builder /app/package.json ./
COPY --from=builder /app/drizzle ./drizzle
COPY --from=prod-deps /app/node_modules ./node_modules

ARG PORT
ARG DATABASE_PATH
ENV PORT=${PORT} \
    NODE_ENV=preview \
    DATABASE_PATH=${DATABASE_PATH}

RUN apk add --no-cache ca-certificates wget && \
    set -eux; \
    cd /tmp; \
    export LITESTREAM_VERSION=0.5.7; \
    case "$(arch)" in \
    x86_64) \
    export LITESTREAM_ARCH=x86_64; \
    export LITESTREAM_SHA256=e62260ec49343272bea635ea8462d36d00fff0bbef27835dcfabd667ddf184c5; \
    ;; \
    aarch64) \
    export LITESTREAM_ARCH=arm64; \
    export LITESTREAM_SHA256=fb53828660808a8a03dfd511b2c6bf498cfc73691ca888cf8beb7b4c435e150d; \
    ;; \
    *) echo "Unsupported architecture"; exit 1 ;; \
    esac; \
    wget -q -O litestream.tar.gz \
    https://github.com/benbjohnson/litestream/releases/download/v${LITESTREAM_VERSION}/litestream-${LITESTREAM_VERSION}-linux-${LITESTREAM_ARCH}.tar.gz; \
    echo "${LITESTREAM_SHA256} *litestream.tar.gz" | sha256sum -c - >/dev/null 2>&1; \
    tar -xf litestream.tar.gz; \
    mv litestream /usr/local/bin/; \
    rm -f litestream.tar.gz; \
    [ "$(command -v litestream)" = '/usr/local/bin/litestream' ]; \
    litestream version && \
    chmod +x /entrypoint.sh

CMD ["/entrypoint.sh"]