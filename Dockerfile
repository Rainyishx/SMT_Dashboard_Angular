# --- STAGE 1: Angular build ---
FROM node:14-bullseye-slim AS builder

ENV NPM_CONFIG_FUND=false \
    NPM_CONFIG_AUDIT=false \
    NG_CLI_ANALYTICS=ci \
    NODE_OPTIONS=--max_old_space_size=4096

WORKDIR /ng-app

# Copy manifests for deterministic install
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Copy license + app source
COPY kendo-ui-license.txt ./kendo-ui-license.txt
COPY . .

# Build args for base href
ARG CONFIG=production
ARG BASEHREF=/dsvc2-4/webapp-angular/

# Build Angular app
RUN node --max_old_space_size=4096 ./node_modules/@angular/cli/bin/ng build \
    --configuration="$CONFIG" \
    --output-path=dist/dis-template \
    --base-href "$BASEHREF" \
    --source-map=false --named-chunks=false

# --- STAGE 2: Nginx runtime ---
FROM nginx:1.14.1-alpine

COPY nginx/default.conf /etc/nginx/conf.d/default.conf
RUN rm -rf /usr/share/nginx/html/*

# Copy built artifacts
COPY --from=builder /ng-app/dist/dis-template /usr/share/nginx/html/dsvc2-4/webapp-angular/

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
