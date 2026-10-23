export async function adminFetch(url: string, options?: RequestInit) {
  const r = await fetch(url, {
    ...options,
    headers: {
      ...(options?.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...options?.headers,
    },
    cache: "no-store",
  });
  const body = (await r.json()) as Record<string, unknown>;
  if (!r.ok)
    throw new Error(
      String(body.error || "The request could not be completed."),
    );
  return body;
}
