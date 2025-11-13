import { isbot } from "isbot";
import { renderToReadableStream } from "react-dom/server";
import type { EntryContext, RouterContextProvider } from "react-router";
import { ServerRouter } from "react-router";
import {
  HydrationDataContextProvider,
  LoaderHydrationContext,
} from "./hydration-data";

export const streamTimeout = 5_000;

export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  routerContext: EntryContext,
  loadContext: RouterContextProvider
) {
  let userAgent = request.headers.get("user-agent");

  const hydrationData = loadContext.get(LoaderHydrationContext);

  const stream = await renderToReadableStream(
    <HydrationDataContextProvider value={hydrationData}>
      <ServerRouter context={routerContext} url={request.url} />
    </HydrationDataContextProvider>,
    {
      onError(error: unknown) {
        responseStatusCode = 500;
        console.error(error);
      },
    }
  );

  responseHeaders.set("Content-Type", "text/html");

  let waitForAllReady =
    (userAgent && isbot(userAgent)) || routerContext.isSpaMode;

  if (waitForAllReady) {
    await stream.allReady;
  }

  return new Response(stream, {
    headers: responseHeaders,
    status: responseStatusCode,
  });
}
