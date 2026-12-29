// Private review only. Prefer the asset host's native byte-range support.
// Some asset bindings return the complete MP4 even for Safari's first two-byte probe.
export async function serveFilm(request, assets) {
  const response = await assets.fetch(request);
  if (response.status !== 200 || request.method !== "GET") return response;
  const headers = new Headers(response.headers);
  headers.set("Accept-Ranges", "bytes");
  const range = request.headers.get("Range");
  const match = range?.match(/^bytes=(\d*)-(\d*)$/);
  if (!match || (!match[1] && !match[2]) || request.headers.has("If-Range")) {
    return new Response(response.body, { headers });
  }

  const bytes = await response.arrayBuffer();
  const size = bytes.byteLength;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (start > end || start >= size) {
    return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + size } });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  headers.delete("Content-Encoding");
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}
