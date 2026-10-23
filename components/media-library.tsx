"use client";
import { useDialogFocus } from "./admin-dialog";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Upload,
  Image as ImageIcon,
  X,
  Save,
  Trash2,
  ArrowUp,
  ArrowDown,
  RefreshCw,
} from "lucide-react";
import { SiteImage } from "./site-image";
import { adminFetch } from "./admin-client";
import { mediaCategories } from "@/lib/cms-shared";
import { uploadLimits, mediaTypes } from "@/lib/media-validation";
async function imageVariants(file: File) {
  const bitmap = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const make = async (width: number) => {
    const scale = Math.min(1, width / bitmap.width, 3200 / bitmap.height);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx)
      throw new Error("Image optimization is unavailable in this browser.");
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob(
        (b) =>
          b
            ? resolve(b)
            : reject(new Error("Could not optimize this photograph.")),
        "image/webp",
        0.86,
      ),
    );
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".webp", {
      type: "image/webp",
    });
  };
  try {
    return {
      file: await make(2400),
      medium: await make(1280),
      small: await make(640),
    };
  } finally {
    bitmap.close();
  }
}
function upload(form: FormData, onProgress: (percent: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/media");
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable)
        onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      let body;
      try {
        body = JSON.parse(xhr.responseText);
      } catch {
        reject(new Error("The upload server returned an invalid response."));
        return;
      }
      if (xhr.status >= 200 && xhr.status < 300) resolve();
      else reject(new Error(body.error || "Upload failed."));
    };
    xhr.onerror = () =>
      reject(new Error("Network error. Your upload was not confirmed."));
    xhr.send(form);
  });
}
export function MediaLibrary() {
  const [assets, setAssets] = useState<Record<string, unknown>[]>([]);
  const [connected, setConnected] = useState(true);
  const [category, setCategory] = useState("NATURE");
  const [filter, setFilter] = useState("All");
  const [album, setAlbum] = useState("");
  const [albumFilter, setAlbumFilter] = useState("All");
  const [progress, setProgress] = useState<{
    name: string;
    percent: number;
  } | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [drag, setDrag] = useState(false);
  const [selected, setSelected] = useState<Record<string, unknown> | null>(
    null,
  );
  const input = useRef<HTMLInputElement>(null);
  const replace = useRef<HTMLInputElement>(null);
  const load = useCallback(async () => {
    const d = await adminFetch("/api/admin/media");
    setAssets(d.media as Record<string, unknown>[]);
    setConnected(!!d.storageConnected);
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => load().catch((e) => setError(e.message)), 0);
    return () => clearTimeout(timer);
  }, [load]);
  async function files(list: FileList | File[], replaceId?: string) {
    if (progress) return;
    setError("");
    setNotice("");
    const values = Array.from(list);
    if (values.length > 20) {
      setError("Upload up to 20 files at a time.");
      return;
    }
    try {
      for (const file of values) {
        if (!mediaTypes.includes(file.type))
          throw new Error(`${file.name}: use JPEG, PNG, WebP, MP4, or WebM.`);
        const video = file.type.startsWith("video/");
        if (file.size > (video ? uploadLimits.video : uploadLimits.image))
          throw new Error(`${file.name}: ${video ? "30" : "12"} MB maximum.`);
        setProgress({ name: file.name, percent: 0 });
        const form = new FormData();
        if (video) form.append("file", file);
        else {
          const optimized = await imageVariants(file);
          Object.entries(optimized).forEach(([key, value]) =>
            form.append(key, value),
          );
        }
        form.append("name", file.name);
        form.append("category", category);
        form.append("album", album);
        if (replaceId) {
          form.append("replaceId", replaceId);
          form.append("confirmReplace", "true");
        }
        await upload(form, (percent) =>
          setProgress({ name: file.name, percent }),
        );
      }
      setNotice(
        `${values.length} ${values.length === 1 ? "file" : "files"} uploaded. Add alt text and publish or assign to content when ready.`,
      );
      await load();
      setSelected(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setProgress(null);
      if (input.current) input.current.value = "";
      if (replace.current) replace.current.value = "";
    }
  }
  async function reorder(id: string, delta: number) {
    const index = assets.findIndex((a) => a.id === id);
    const next = [...assets];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    try {
      for (const [i, a] of next.entries())
        await adminFetch("/api/admin/media", {
          method: "PATCH",
          body: JSON.stringify(toEditable(a, i)),
        });
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
  }
  const visible = assets.filter(
    (a) =>
      (filter === "All" || a.category === filter) &&
      (albumFilter === "All" || a.album === albumFilter),
  );
  const albums = [
    ...new Set(assets.map((a) => String(a.album)).filter(Boolean)),
  ];
  return (
    <>
      <div className="media-upload-options">
        <label>
          Assign new uploads to
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {mediaCategories.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Album
          <input
            list="existing-albums"
            placeholder="Choose or create an album"
            value={album}
            onChange={(e) => setAlbum(e.target.value)}
          />
          <datalist id="existing-albums">
            {albums.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </datalist>
        </label>
      </div>
      {!connected && (
        <div className="admin-alert error">
          Private cloud storage is not connected. Configure the BUCKET binding
          before uploading.
        </div>
      )}
      <button
        className={`media-dropzone ${drag ? "dragging" : ""}`}
        disabled={!!progress || !connected}
        onClick={() => input.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          files(e.dataTransfer.files);
        }}
      >
        <Upload size={28} />
        <strong>
          {progress
            ? `Uploading ${progress.name}`
            : "Drop something extraordinary here."}
        </strong>
        <span>Drag photographs or videos, or click to browse.</span>
        <small>
          JPEG, PNG, WebP up to 12 MB · MP4, WebM up to 30 MB · Photos
          automatically resized and optimized
        </small>
        {progress && (
          <>
            <progress value={progress.percent} max={100} />
            <span>{progress.percent}%</span>
          </>
        )}
      </button>
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
        multiple
        hidden
        onChange={(e) => e.target.files && files(e.target.files)}
      />
      {error && (
        <div className="admin-alert error" role="alert">
          {error}
        </div>
      )}
      {notice && (
        <div className="admin-alert success" role="status">
          {notice}
        </div>
      )}
      <div className="media-library-toolbar">
        <h2>
          Your visual world.<span>{assets.length} assets</span>
        </h2>
        <div>
          <select
            aria-label="Filter media category"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            {mediaCategories.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <select
            aria-label="Filter media album"
            value={albumFilter}
            onChange={(e) => setAlbumFilter(e.target.value)}
          >
            <option>All</option>
            {albums.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="media-library-grid">
        {visible.map((a) => (
          <article
            key={String(a.id)}
            draggable
            onDragStart={(e) =>
              e.dataTransfer.setData("text/plain", String(a.id))
            }
            onDragOver={(e) => e.preventDefault()}
            onDrop={async (e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData("text/plain");
              const from = assets.findIndex((x) => x.id === id),
                to = assets.findIndex((x) => x.id === a.id);
              if (from !== -1 && to !== -1) reorder(id, to - from);
            }}
          >
            <button
              className="media-thumb"
              onClick={() => setSelected(a)}
              aria-label={`Edit ${a.name}`}
            >
              {String(a.mime).startsWith("video/") ? (
                <video src={`/media/${a.id}`} preload="metadata" />
              ) : (
                <SiteImage
                  src={`/media/${a.id}?size=small`}
                  alt={String(a.alt || a.name)}
                />
              )}
              <span className={`badge ${a.is_public ? "good" : "draft"}`}>
                {a.is_public ? "Public" : "Private"}
              </span>
            </button>
            <div className="media-caption">
              <strong>{String(a.name)}</strong>
              <small>
                {String(a.category)}
                {a.album ? ` / ${a.album}` : ""}
              </small>
              <div>
                <button
                  onClick={() => reorder(String(a.id), -1)}
                  aria-label={`Move ${a.name} earlier`}
                >
                  <ArrowUp size={14} />
                </button>
                <button onClick={() => setSelected(a)}>Edit details</button>
                <button
                  onClick={() => reorder(String(a.id), 1)}
                  aria-label={`Move ${a.name} later`}
                >
                  <ArrowDown size={14} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {!visible.length && (
        <div className="admin-panel admin-empty">
          <ImageIcon size={36} />
          <h2>Room for your perspective.</h2>
          <p>
            Upload authentic estate photographs, create albums, and bring the
            website to life.
          </p>
        </div>
      )}
      {selected && (
        <MediaDetails
          asset={selected}
          onClose={() => setSelected(null)}
          onSave={async () => {
            await load();
            setSelected(null);
            setNotice("Media details saved.");
          }}
          onReplace={() => {
            if (
              window.confirm(
                "Replace this file everywhere it appears? Published content may update immediately.",
              )
            )
              replace.current?.click();
          }}
          onDelete={async () => {
            if (
              !window.confirm(
                "Permanently delete this file? Assets used by published content cannot be deleted.",
              )
            )
              return;
            try {
              await adminFetch("/api/admin/media", {
                method: "DELETE",
                body: JSON.stringify({ id: selected.id, confirmed: true }),
              });
              await load();
              setSelected(null);
              setNotice("Media asset deleted.");
            } catch (e) {
              setError((e as Error).message);
              setSelected(null);
            }
          }}
        />
      )}
      <input
        ref={replace}
        type="file"
        hidden
        accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
        onChange={(e) =>
          e.target.files &&
          selected &&
          files(e.target.files, String(selected.id))
        }
      />
    </>
  );
}
function toEditable(a: Record<string, unknown>, order?: number) {
  return {
    id: a.id,
    name: String(a.name),
    description: String(a.description || ""),
    alt: String(a.alt || ""),
    category: String(a.category),
    album: String(a.album || ""),
    isPublic: !!a.is_public,
    featured: !!a.featured,
    sortOrder: order ?? Number(a.sort_order || 0),
    socialUrl: String(a.social_url || ""),
  };
}
function MediaDetails({
  asset,
  onClose,
  onSave,
  onReplace,
  onDelete,
}: {
  asset: Record<string, unknown>;
  onClose: () => void;
  onSave: () => Promise<void>;
  onReplace: () => void;
  onDelete: () => void;
}) {
  useDialogFocus(onClose);
  const [form, setForm] = useState(toEditable(asset));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <div
      className="admin-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Edit media"
    >
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          try {
            await adminFetch("/api/admin/media", {
              method: "PATCH",
              body: JSON.stringify(form),
            });
            await onSave();
          } catch (e) {
            setError((e as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        <header>
          <h2>Every image tells a story.</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close media editor"
          >
            <X />
          </button>
        </header>
        <div className="media-details-layout">
          <div>
            {String(asset.mime).startsWith("video/") ? (
              <video src={`/media/${asset.id}`} controls preload="metadata" />
            ) : (
              <SiteImage
                src={`/media/${asset.id}?size=medium`}
                alt={form.alt || form.name}
              />
            )}
            <p className="admin-small">
              {String(asset.mime)} ·{" "}
              {(Number(asset.bytes) / 1024 / 1024).toFixed(2)} MB
              <br />
              URL: /media/{String(asset.id)}
            </p>
            <button
              type="button"
              className="admin-button ghost"
              onClick={onReplace}
            >
              <RefreshCw size={15} />
              Replace file
            </button>
          </div>
          <div className="admin-form-grid">
            {["name", "alt", "description", "album", "socialUrl"].map((key) => (
              <label className="admin-field full" key={key}>
                <span>
                  {
                    {
                      name: "Name",
                      alt: "Alt text",
                      description: "Description",
                      album: "Album (new or existing)",
                      socialUrl: "Optional social post URL",
                    }[key]
                  }
                </span>
                <input
                  value={String(form[key as keyof typeof form])}
                  onChange={(e) =>
                    setForm((x) => ({ ...x, [key]: e.target.value }))
                  }
                />
              </label>
            ))}
            <label className="admin-field full">
              <span>Website section / category</span>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((x) => ({ ...x, category: e.target.value }))
                }
              >
                {mediaCategories.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label className="admin-check">
              <input
                type="checkbox"
                checked={form.isPublic}
                onChange={(e) =>
                  setForm((x) => ({ ...x, isPublic: e.target.checked }))
                }
              />
              Publish to public gallery
            </label>
            <label className="admin-check">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm((x) => ({ ...x, featured: e.target.checked }))
                }
              />
              Featured photograph
            </label>
            <label className="admin-field">
              <span>Gallery order</span>
              <input
                type="number"
                min={0}
                value={form.sortOrder}
                onChange={(e) =>
                  setForm((x) => ({ ...x, sortOrder: Number(e.target.value) }))
                }
              />
            </label>
          </div>
        </div>
        {error && (
          <div className="admin-alert error" role="alert">
            {error}
          </div>
        )}
        <div className="editor-actions">
          <button className="admin-button" disabled={busy}>
            <Save size={15} />
            {busy ? "Saving…" : "Save details"}
          </button>
          <button
            type="button"
            className="admin-button ghost danger"
            onClick={onDelete}
          >
            <Trash2 size={15} />
            Delete file
          </button>
        </div>
      </form>
    </div>
  );
}
