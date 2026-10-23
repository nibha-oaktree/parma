export const uploadLimits = {
  image: 12 * 1024 * 1024,
  video: 30 * 1024 * 1024,
  total: 40 * 1024 * 1024,
};
export function allowedMedia(bytes: Uint8Array, mime: string) {
  if (mime === "image/jpeg")
    return bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  if (mime === "image/png")
    return (
      bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71
    );
  if (mime === "image/webp")
    return (
      new TextDecoder().decode(bytes.slice(0, 4)) === "RIFF" &&
      new TextDecoder().decode(bytes.slice(8, 12)) === "WEBP"
    );
  if (mime === "video/mp4")
    return new TextDecoder().decode(bytes.slice(4, 8)) === "ftyp";
  if (mime === "video/webm")
    return (
      bytes[0] === 26 && bytes[1] === 69 && bytes[2] === 223 && bytes[3] === 163
    );
  return false;
}
export const mediaTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "video/mp4",
  "video/webm",
];
