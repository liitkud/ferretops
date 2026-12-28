import openNextWorker from "../.open-next/worker.js";

const APP_PATH = "/app";

const worker = {
  fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === APP_PATH || url.pathname.startsWith(`${APP_PATH}/`)) {
      if (!env.APP_ORIGIN) {
        return new Response("FerretOPS app origin is not configured.", { status: 503 });
      }

      const origin = new URL(env.APP_ORIGIN);
      const appPath = url.pathname.slice(APP_PATH.length) || "/";
      const target = new URL(`${appPath}${url.search}`, origin);
      return fetch(new Request(target, request));
    }

    return openNextWorker.fetch(request, env, ctx);
  },
};

export default worker;
