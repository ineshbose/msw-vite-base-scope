# msw/vite worker scope with a non-root Vite `base`

Reproduction for `msw/vite` when Vite's `base` is not the path the app's pages are served from, as in Nuxt (`base: '/_nuxt/'`, pages at `/`).

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000.

- **Expected:** `Worker scope: http://localhost:3000/` and `Response: {"greeting":"mocked"}`.
- **Actual:** `Worker scope: http://localhost:3000/_nuxt/` and the request is not mocked (`request failed: Failed to fetch`). The console shows:

  > [MSW] Cannot intercept requests on this page because it's outside of the worker's scope ("http://localhost:3000/_nuxt/").

The plugin serves the worker at `/_nuxt/mockServiceWorker.js` with `Service-Worker-Allowed: /`, but registers it through `createDefaultNetworkOptions(workerUrl)` without a `scope`, so the browser defaults the scope to `/_nuxt/`.
