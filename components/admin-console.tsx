"use client";
import { experienceField } from "@/lib/experience-list";
import { studioId } from "@/lib/visitor-pages";
import { BrandMark } from "@/components/brand-mark";
import Link from "@/components/site-link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  Plus,
  Image as ImageIcon,
  LayoutDashboard,
  Home,
  Trees,
  House,
  CalendarDays,
  BookOpen,
  MessagesSquare,
  Settings,
  Share2,
  Users,
  LogOut,
  Menu,
  X,
  Upload,
  Search,
  Save,
  Eye,
  Send,
  History,
  ArrowUp,
  ArrowDown,
  Check,
} from "lucide-react";
import { SiteImage } from "./site-image";
import {
  fieldSets,
  blank,
  labelFor,
  type ContentRecord,
  type ContentData,
  type Resource,
  type Field,
} from "@/lib/cms-shared";
import { interests } from "@/lib/content";
import { useDialogFocus } from "./admin-dialog";
import { MediaLibrary } from "./media-library";
const sections = [
  ["overview", "Overview", LayoutDashboard],
  ["homepage", "Homepage", Home],
  ["media", "Media library", ImageIcon],
  ["residences", "Residences", House],
  ["facilities", "Services & Experiences", Trees],
  ["calendar", "Owner calendar", CalendarDays],
  ["events", "Events & retreats", CalendarDays],
  ["journal", "Journal", BookOpen],
  ["inquiries", "Inquiries", MessagesSquare],
  ["social", "Social profiles", Share2],
  ["settings", "Site settings", Settings],
  ["users", "People & permissions", Users],
] as const;
import { adminFetch } from "./admin-client";
// Native top-level anchors are required for Sites authentication.
/* eslint-disable @next/next/no-html-link-for-pages */
export function AdminConsole({ section }: { section: string }) {
  const [overview, setOverview] = useState<Record<string, unknown> | null>(
    null,
  );
  const [error, setError] = useState("");
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    let alive = true;
    adminFetch("/api/admin/overview")
      .then((d) => {
        if (alive) setOverview(d);
      })
      .catch((e) => {
        if (alive) setError(e.message);
      });
    return () => {
      alive = false;
    };
  }, []);
  const admin = overview?.admin as { email: string; role: string } | undefined;
  const title = sections.find((x) => x[0] === section)?.[1] || section;
  return (
    <div className="admin-app">
      <aside className={`admin-sidebar ${menu ? "open" : ""}`}>
        <Link className="admin-brand" href="/admin">
          <BrandMark /><span>THE PRIVATE STUDIO</span>
        </Link>
        <button
          className="admin-menu-close"
          onClick={() => setMenu(false)}
          aria-label="Close dashboard menu"
        >
          <X />
        </button>
        <nav aria-label="Dashboard navigation">
          {sections
            .filter(
              ([id]) =>
                (id !== "calendar" || admin?.role === "owner") && !(
                  admin?.role === "editor" &&
                  ["inquiries", "users"].includes(id)
                ) && !(admin?.role === "admin" && id === "users"),
            )
            .map(([id, label, Icon]) => (
              <Link
                className={section === id ? "active" : ""}
                href={id === "overview" ? "/admin" : `/admin/${id}`}
                key={id}
              >
                <Icon size={17} />
                {label}
                {section === id && <span />}
              </Link>
            ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <Link href="/" target="_blank">
            View public website <ArrowUpRight size={15} />
          </Link>
          <a href="/signout-with-chatgpt?return_to=%2Fadmin" target="_top">
            Sign out <LogOut size={15} />
          </a>
          <small>
            {admin?.email || "Authorized account"}
            <br />
            {admin?.role || "Checking permissions"}
          </small>
        </div>
      </aside>
      <div className="admin-workspace">
        <header className="admin-topbar">
          <div>
            <button
              onClick={() => setMenu(!menu)}
              className="admin-mobile-toggle"
              aria-label="Open dashboard menu"
            >
              <Menu size={20} />
            </button>
            <span>PARMA by Nibha / {title}</span>
          </div>
          <span className="admin-private">
            <span /> PRIVATE DASHBOARD
          </span>
        </header>
        <div className="admin-content">
          <div className="admin-title">
            <div>
              <span className="eyebrow">A LIVING CREATIVE SANCTUARY</span>
              <h1>
                {section === "overview" ? "A little room to create." : title}
              </h1>
            </div>
            <Link href="/" target="_blank">
              View website <ArrowUpRight size={16} />
            </Link>
          </div>
          {error && (
            <div className="admin-alert error" role="alert">
              {error}
            </div>
          )}
          {section === "overview" ? (
            <Overview data={overview} />
          ) : section === "media" ? (
            <MediaLibrary />
          ) : section === "inquiries" ? (
            <InquiryManager />
          ) : section === "users" ? (
            <UserManager />
          ) : (
            <ContentEditor
              resource={section as Resource}
              role={admin?.role || "editor"}
            />
          )}
        </div>
        <div className="admin-bottom">
          PARMA by Nibha PRIVATE STUDIO<span>Stay. Create. Gather. Transform.</span>
        </div>
      </div>
    </div>
  );
}
function Overview({ data }: { data: Record<string, unknown> | null }) {
  const stats = data?.stats as Record<string, number | null> | undefined;
  const services = data?.services as Record<string, boolean> | undefined;
  const recent = data?.recent as
    | {
        resource: string;
        record_id: string;
        action: string;
        created_at: number;
      }[]
    | undefined;
  return (
    <>
      <p className="admin-intro">
        Your estate, your stories, your community. Everything you need to keep
        PARMA by Nibha growing.
      </p>
      <div className="admin-stats">
        {[
          ["inquiries", "Total inquiries"],
          ["newInquiries", "New inquiries"],
          ["events", "Upcoming events"],
          ["residences", "Published residences"],
          ["media", "Media assets"],
        ].map(([key, label]) => (
          <div key={key}>
            <span>{label}</span>
            <strong>{stats ? (stats[key] ?? "—") : "…"}</strong>
          </div>
        ))}
      </div>
      <div className="admin-panel">
        <div className="admin-panel-heading">
          <h2>Make something happen.</h2>
          <span className="eyebrow">QUICK ACTIONS</span>
        </div>
        <div className="quick-actions">
          {[
            ["media", "Upload photos", Upload],
            ["events", "Add event", CalendarDays],
            ["residences", "Edit property", House],
            ["inquiries", "View inquiries", MessagesSquare],
            ["homepage", "Edit homepage", Home],
            ["social", "Social media settings", Share2],
          ].map(([id, label, Icon]) => {
            const C = Icon as typeof Upload;
            return (
              <Link key={String(id)} href={`/admin/${id}`}>
                <C size={23} />
                <span>{String(label)}</span>
                <ArrowUpRight size={16} />
              </Link>
            );
          })}
        </div>
      </div>
      <div className="admin-two">
        <section className="admin-panel">
          <div className="admin-panel-heading">
            <h2>Recently updated.</h2>
            <History size={19} />
          </div>
          {recent?.length ? (
            recent.map((r, i) => (
              <Link
                className="recent-row"
                key={i}
                href={`/admin/${r.resource}`}
              >
                <div>
                  <strong>
                    {r.resource} / {r.record_id}
                  </strong>
                  <small>
                    {r.action} · {new Date(r.created_at).toLocaleString()}
                  </small>
                </div>
                <ArrowUpRight size={16} />
              </Link>
            ))
          ) : (
            <div className="admin-empty">
              <Trees size={30} />
              <p>A clean slate. Your content changes will appear here.</p>
            </div>
          )}
        </section>
        <section className="admin-panel">
          <div className="admin-panel-heading">
            <h2>Connections.</h2>
            <Settings size={19} />
          </div>
          {[
            ["database", "Content database"],
            ["storage", "Private media storage"],
            ["email", "Inquiry email delivery"],
          ].map(([key, label]) => (
            <div className="service-row" key={key}>
              <span>{label}</span>
              <span className={`badge ${services?.[key] ? "good" : "draft"}`}>
                {services?.[key] ? "Connected" : "Setup needed"}
              </span>
            </div>
          ))}
          <p className="admin-small">
            Email delivery needs a verified sender, an administrator
            destination, and a Resend API key. No credentials are exposed to
            visitors.
          </p>
        </section>
      </div>
    </>
  );
}
function ContentEditor({
  resource,
  role,
}: {
  resource: Resource;
  role: string;
}) {
  const [rows, setRows] = useState<ContentRecord[]>([]);
  const [selected, setSelected] = useState<ContentRecord | null>(null);
  const [form, setForm] = useState<ContentData>({});
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  const [picker, setPicker] = useState<Field | null>(null);
  const [revisions, setRevisions] = useState<Record<string, unknown>[] | null>(
    null,
  );
  const load = useCallback(
    async (id?: string) => {
      const result = await adminFetch(`/api/admin/${resource}`);
      const list = result.records as ContentRecord[];
      setRows(list);
      const row = list.find((x) => x.id === id) || list[0] || null;
      setSelected(row);
      setForm(row?.draft || {});
      setDirty(false);
      return row;
    },
    [resource],
  );
  useEffect(() => {
    const timer = setTimeout(() => {
      load().catch((e) => setError(e.message));
    }, 0);
    return () => clearTimeout(timer);
  }, [load]);
  function pick(row: ContentRecord) {
    if (dirty && !window.confirm("Discard your unsaved edits?")) return;
    setSelected(row);
    setForm(row.draft);
    setDirty(false);
    setNotice("");
    setError("");
    setRevisions(null);
  }
  function change(key: string, value: ContentData[string]) {
    setForm((x) => ({ ...x, [key]: value }));
    setDirty(true);
  }
  async function action(kind: string) {
    if (!selected) return;
    if (
      ["delete", "unpublish"].includes(kind) &&
      !window.confirm(
        kind === "delete"
          ? "Delete this unpublished entry permanently?"
          : "Unpublish this content from the website?",
      )
    )
      return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      let current = selected;
      if (kind === "save" || (kind === "publish" && dirty)) {
        await adminFetch(`/api/admin/${resource}`, {
          method: "POST",
          body: JSON.stringify({
            id: current.id,
            version: current.version,
            action: "save",
            data: form,
          }),
        });
        current = (await load(current.id))!;
      }
      if (kind !== "save") {
        await adminFetch(`/api/admin/${resource}`, {
          method: "POST",
          body: JSON.stringify({
            id: current.id,
            version: current.version,
            action: kind,
          }),
        });
        await load(kind === "delete" ? undefined : current.id);
      }
      setNotice(
        kind === "save"
          ? "Draft saved. The public website is unchanged."
          : kind === "publish"
            ? "Published. Your changes are now live."
            : kind === "unpublish"
              ? "Unpublished from the public website."
              : "Entry deleted.",
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save.");
    } finally {
      setBusy(false);
    }
  }
  function add() {
    if (dirty && !window.confirm("Discard your unsaved edits?")) return;
    const row = {
      id: crypto.randomUUID(),
      draft: blank(resource),
      published: null,
      state: "draft",
      version: 0,
      updatedAt: 0,
    };
    setSelected(row);
    setForm(row.draft);
    setDirty(true);
    setError("");
    setNotice("");
  }
  async function history() {
    if (!selected) return;
    try {
      const r = await adminFetch(
        `/api/admin/${resource}?revisions=${selected.id}`,
      );
      setRevisions(r.revisions as Record<string, unknown>[]);
    } catch (e) {
      setError((e as Error).message);
    }
  }
  const experience = resource === "facilities" && selected ? experienceField(selected.id) : undefined;
  return (
    <>
      <div className="admin-editor-toolbar">
        <p>Save a draft, preview it, then publish when it feels right.</p>
        {!["homepage", "settings"].includes(resource) && (
          <button className="admin-button" onClick={add}>
            <Plus size={16} />
            Add{" "}
            {resource === "journal"
              ? "story"
              : resource === "social"
                ? "profile"
                : resource === "events"
                  ? "event"
                  : resource === "facilities"
                    ? "facility"
                    : "residence"}
          </button>
        )}
      </div>
      <div
        className={`editor-layout ${["homepage", "settings"].includes(resource) ? "singleton" : ""}`}
      >
        {!["homepage", "settings"].includes(resource) && (
          <div className="record-list">
            {rows.map((row) => (
              <button
                key={row.id}
                className={selected?.id === row.id ? "selected" : ""}
                onClick={() => pick(row)}
              >
                <strong>{labelFor(row)}</strong>
                <span
                  className={`badge ${row.state === "published" ? "good" : "draft"}`}
                >
                  {row.state}
                </span>
              </button>
            ))}
            {!rows.length && <p>No entries yet. Add your first one.</p>}
          </div>
        )}
        <div>
          {notice && (
            <div className="admin-alert success" role="status">
              <Check size={16} />
              {notice}
            </div>
          )}
          {error && (
            <div className="admin-alert error" role="alert">
              {error}
            </div>
          )}
          {selected ? (
            <>
              <section className="admin-panel editor-panel">
                <div className="admin-panel-heading">
                  <h2>{labelFor({ ...selected, draft: form })}</h2>
                  <span className="badge draft">
                    {dirty
                      ? "Unsaved edits"
                      : selected.version
                        ? "Saved draft"
                        : "Initial content"}
                  </span>
                </div>
                <div className="admin-form-grid">
                  {fieldSets[resource]
                    .filter(field => field.key !== "experienceLabel" || experience)
                    .filter(field => field.key !== "studioKitchen" || selected.id === studioId)
                    .map((field) => (
                    <AdminField
                      key={field.key}
                      field={field.key === "experienceLabel" && experience
                        ? { ...field, label: experience.label, hint: "Edit this short line, then publish. Clear to restore: " + experience.fallback }
                        : field}
                      value={field.key === "experienceLabel" ? form[field.key] ?? experience?.fallback : form[field.key]}
                      change={(v) => change(field.key, v)}
                      pick={(index) =>
                        setPicker(
                          index === undefined
                            ? field
                            : {
                                ...field,
                                key: field.key + ":" + index,
                                type: "media",
                              },
                        )
                      }
                    />
                  ))}
                </div>
                <div className="editor-actions">
                  <button
                    className="admin-button"
                    onClick={() => action("save")}
                    disabled={busy}
                  >
                    <Save size={16} />
                    {busy ? "Working…" : "Save draft"}
                  </button>
                  <button
                    className="admin-button ghost"
                    onClick={() => {
                      if (dirty) {
                        setError("Save your draft before previewing.");
                        return;
                      }
                      window.open(
                        `/admin/preview?resource=${resource}&id=${selected.id}`,
                        "_blank",
                        "noopener",
                      );
                    }}
                  >
                    <Eye size={16} />
                    Preview draft
                  </button>
                  {role !== "editor" && (
                    <button
                      className="admin-button dark"
                      disabled={busy}
                      onClick={() => action("publish")}
                    >
                      <Send size={15} />
                      Publish
                    </button>
                  )}
                </div>
                <div className="editor-secondary">
                  <button onClick={history}>
                    <History size={14} />
                    Revision history
                  </button>
                  {role !== "editor" &&
                    !["homepage", "settings"].includes(resource) && (
                      <button onClick={() => action("unpublish")}>
                        Unpublish
                      </button>
                    )}
                  {["events", "journal", "social"].includes(resource) &&
                    role !== "editor" && (
                      <button
                        className="danger"
                        onClick={() => action("delete")}
                      >
                        Delete entry
                      </button>
                    )}
                </div>
              </section>
              {revisions && (
                <section className="admin-panel">
                  <h2>Revision history</h2>
                  {revisions.length ? (
                    revisions.map((r) => (
                      <div className="revision-row" key={String(r.id)}>
                        <div>
                          <strong>{String(r.action)}</strong>
                          <small>
                            {new Date(Number(r.created_at)).toLocaleString()} ·{" "}
                            {String(r.actor)}
                          </small>
                        </div>
                        <button
                          className="admin-button ghost"
                          onClick={async () => {
                            if (
                              !window.confirm(
                                "Restore this revision as a draft?",
                              )
                            )
                              return;
                            try {
                              await adminFetch(`/api/admin/${resource}`, {
                                method: "POST",
                                body: JSON.stringify({
                                  id: selected.id,
                                  version: selected.version,
                                  action: "restore",
                                  revisionId: r.id,
                                }),
                              });
                              await load(selected.id);
                              setNotice(
                                "Revision restored as a draft. Publish to make it live.",
                              );
                              setRevisions(null);
                            } catch (e) {
                              setError((e as Error).message);
                            }
                          }}
                        >
                          Restore draft
                        </button>
                      </div>
                    ))
                  ) : (
                    <p>No revisions yet.</p>
                  )}
                </section>
              )}
            </>
          ) : (
            <div className="admin-panel admin-empty">
              <BookOpen size={32} />
              <h2>Your next story starts here.</h2>
              <p>
                Add an entry to begin. Nothing will appear publicly until you
                publish.
              </p>
            </div>
          )}
        </div>
      </div>
      {picker && (
        <MediaPicker
          multiple={picker.type === "gallery"}
          onClose={() => setPicker(null)}
          onSelect={(src) => {
            if (picker.key.includes(":")) {
              const [key, index] = picker.key.split(":");
              const rows = String(form[key])
                .split("\n")
                .filter(Boolean)
                .map((line) => line.split("|").map((x) => x.trim()));
              rows[Number(index)][3] = src;
              change(key, rows.map((row) => row.join(" | ")).join("\n"));
              setPicker(null);
              return;
            }
            change(
              picker.key,
              picker.type === "gallery"
                ? [
                    ...(Array.isArray(form[picker.key])
                      ? (form[picker.key] as string[])
                      : []),
                    src,
                  ]
                : src,
            );
            if (picker.type !== "gallery") setPicker(null);
          }}
        />
      )}
    </>
  );
}
function AdminField({
  field,
  value,
  change,
  pick,
}: {
  field: Field;
  value: ContentData[string];
  change: (v: ContentData[string]) => void;
  pick: (index?: number) => void;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const hintId = useId();
  const text = String(value ?? "");
  const full = ["textarea", "richtext", "gallery", "sections"].includes(
    field.type || "",
  );
  function format(before: string, after = "") {
    const el = ref.current;
    if (!el) return;
    const start = el.selectionStart,
      end = el.selectionEnd;
    change(
      text.slice(0, start) +
        before +
        text.slice(start, end) +
        after +
        text.slice(end),
    );
    el.focus();
  }
  if (field.type === "experiences") {
    const rows = text
      .split("\n")
      .filter(Boolean)
      .map((line) => line.split("|").map((x) => x.trim()));
    const update = (index: number, column: number, value: string) => {
      const next = rows.map((row) => [...row]);
      next[index][column] = value.replace(/[|\n]/g, " ");
      change(next.map((row) => row.join(" | ")).join("\n"));
    };
    return (
      <div className="admin-field full">
        <span>{field.label}</span>
        <div className="experience-editor">
          {rows.map((row, i) => (
            <div key={i}>
              <header>
                <strong>Experience {i + 1}</strong>
                <button
                  type="button"
                  aria-label={`Remove experience ${i + 1}`}
                  onClick={() =>
                    change(
                      rows
                        .filter((_, j) => i !== j)
                        .map((r) => r.join(" | "))
                        .join("\n"),
                    )
                  }
                >
                  <X size={15} />
                </button>
              </header>
              <div className="admin-form-grid">
                {["Title", "Description", "Destination link"].map(
                  (label, j) => (
                    <label className="admin-field" key={label}>
                      <span>{label}</span>
                      <input
                        value={row[j] || ""}
                        onChange={(e) => update(i, j, e.target.value)}
                      />
                    </label>
                  ),
                )}
                <div className="admin-field">
                  <span>Photograph</span>
                  {row[3] && (
                    <SiteImage
                      className="experience-editor-image"
                      src={row[3]}
                      alt="Experience preview"
                    />
                  )}
                  <button
                    className="admin-button ghost"
                    type="button"
                    onClick={() => pick(i)}
                  >
                    <ImageIcon size={15} />
                    Choose photograph
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button
          className="admin-button ghost"
          type="button"
          onClick={() =>
            change(
              [...rows, ["New experience", "", "/contact", ""]]
                .map((row) => row.join(" | "))
                .join("\n"),
            )
          }
        >
          <Plus size={15} />
          Add experience
        </button>
      </div>
    );
  }
  if (field.type === "checkbox")
    return (
      <label className="admin-check">
        <input
          type="checkbox"
          checked={!!value}
          onChange={(e) => change(e.target.checked)}
        />
        {field.label}
      </label>
    );
  if (field.type === "sections") {
    const sections = Array.isArray(value) ? value : [];
    return (
      <div className="admin-field full">
        <span>{field.label}</span>
        <small>{field.hint}</small>
        <div className="section-sort">
          {sections.map((section, i) => (
            <div
              draggable
              onDragStart={(e) =>
                e.dataTransfer.setData("text/plain", String(i))
              }
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const from = Number(e.dataTransfer.getData("text/plain"));
                if (
                  !Number.isInteger(from) ||
                  from < 0 ||
                  from >= sections.length
                )
                  return;
                const next = [...sections];
                const [m] = next.splice(from, 1);
                next.splice(i, 0, m);
                change(next);
              }}
              key={section}
            >
              <label>
                <input
                  type="checkbox"
                  checked={!section.startsWith("!")}
                  onChange={() =>
                    change(
                      sections.map((s, j) =>
                        j === i
                          ? s.startsWith("!")
                            ? s.slice(1)
                            : "!" + s
                          : s,
                      ),
                    )
                  }
                />
                {section.replace("!", "")}
              </label>
              <button
                type="button"
                aria-label={`Move ${section} up`}
                disabled={!i}
                onClick={() => {
                  const next = [...sections];
                  [next[i - 1], next[i]] = [next[i], next[i - 1]];
                  change(next);
                }}
              >
                <ArrowUp size={15} />
              </button>
              <button
                type="button"
                aria-label={`Move ${section} down`}
                disabled={i === sections.length - 1}
                onClick={() => {
                  const next = [...sections];
                  [next[i + 1], next[i]] = [next[i], next[i + 1]];
                  change(next);
                }}
              >
                <ArrowDown size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (field.type === "gallery") {
    const list = Array.isArray(value) ? value : [];
    return (
      <div className="admin-field full">
        <span>{field.label}</span>
        <div className="admin-gallery-order">
          {list.map((src, i) => (
            <div key={`${src}-${i}`}>
              <SiteImage src={src} alt="Selected gallery photograph" />
              <div>
                <button
                  aria-label="Move image earlier"
                  disabled={!i}
                  onClick={() => {
                    const next = [...list];
                    [next[i - 1], next[i]] = [next[i], next[i - 1]];
                    change(next);
                  }}
                >
                  ←
                </button>
                <button
                  aria-label="Remove gallery image"
                  onClick={() => change(list.filter((_, j) => i !== j))}
                >
                  <X size={13} />
                </button>
                <button
                  aria-label="Move image later"
                  disabled={i === list.length - 1}
                  onClick={() => {
                    const next = [...list];
                    [next[i + 1], next[i]] = [next[i], next[i + 1]];
                    change(next);
                  }}
                >
                  →
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          className="admin-button ghost"
          type="button"
          onClick={() => pick()}
        >
          <Plus size={15} />
          Choose photographs
        </button>
      </div>
    );
  }
  if (field.type === "media")
    return (
      <div className="admin-field">
        <span>{field.label}</span>
        {text.startsWith("/illustrations/") && <small>Illustrative stock · Pexels {text.split("/").pop()?.split(".")[0]} · Replace with an approved image</small>}
        {text && (
          <div className="chosen-media">
            {field.key.toLowerCase().includes("video") ? (
              <video src={text} controls preload="metadata" />
            ) : (
              <SiteImage src={text} alt={`${field.label} preview`} />
            )}
          </div>
        )}
        <div className="media-field-input">
          <input
            value={text}
            onChange={(e) => change(e.target.value)}
            placeholder="Choose a library asset or image URL"
            aria-label={field.label}
          />
          <button aria-label={`Choose ${field.label}`} onClick={() => pick()}>
            <ImageIcon size={18} />
          </button>
          {text && (
            <button
              onClick={() => change("")}
              aria-label={`Clear ${field.label}`}
            >
              <X size={16} />
            </button>
          )}
        </div>
        {field.hint && <small>{field.hint}</small>}
      </div>
    );
  return (
    <label className={`admin-field ${full ? "full" : ""}`}>
      <span>{field.label}</span>
      {field.type === "richtext" && (
        <div className="rich-toolbar">
          <button type="button" onClick={() => format("**", "**")}>
            <b>Bold</b>
          </button>
          <button type="button" onClick={() => format("*", "*")}>
            <i>Italic</i>
          </button>
          <button type="button" onClick={() => format("\n## ")}>
            Heading
          </button>
          <button type="button" onClick={() => format("\n- ")}>
            List
          </button>
          <button
            type="button"
            onClick={() => format("[", "](https://example.com)")}
          >
            Link
          </button>
        </div>
      )}
      {field.type === "select" ? (
        <select aria-label={field.label} aria-describedby={field.hint ? hintId : undefined} value={text || (field.key === "stayStatus" ? "Not open yet" : "")} onChange={(e) => change(e.target.value)}>
          {field.options?.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      ) : ["textarea", "richtext"].includes(field.type || "") ? (
        <textarea
          ref={ref}
          aria-label={field.label}
          aria-describedby={field.hint ? hintId : undefined}
          rows={field.type === "richtext" ? 14 : 5}
          value={text}
          onChange={(e) => change(e.target.value)}
        />
      ) : (
        <input
          aria-label={field.label}
          aria-describedby={field.hint ? hintId : undefined}
          type={
            field.type === "number"
              ? "number"
              : field.type === "date"
                ? "date"
                : field.type === "email"
                  ? "email"
                  : "text"
          }
          min={0}
          value={text}
          onChange={(e) =>
            change(
              field.type === "number"
                ? e.target.value === ""
                  ? ""
                  : Number(e.target.value)
                : e.target.value,
            )
          }
        />
      )}{" "}
      {field.hint && <small id={hintId}>{field.hint}</small>}
    </label>
  );
}
export function MediaPicker({
  multiple = false,
  onSelect,
  onClose,
}: {
  multiple?: boolean;
  onSelect: (src: string) => void;
  onClose: () => void;
}) {
  useDialogFocus(onClose);
  const [assets, setAssets] = useState<Record<string, unknown>[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    adminFetch("/api/admin/media")
      .then((d) => setAssets(d.media as Record<string, unknown>[]))
      .catch((e) => setError(e.message));
  }, []);
  return (
    <div
      className="admin-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Choose media"
    >
      <div>
        <header>
          <h2>From your library.</h2>
          <button onClick={onClose} aria-label="Close media picker">
            <X />
          </button>
        </header>
        {error && <p role="alert">{error}</p>}
        <p>
          {multiple
            ? "Choose one or more assets, then select Done."
            : "Select an asset."}{" "}
          Uploaded files remain private until their content is published.
        </p>
        <div className="media-picker-grid">
          {assets.map((a) => (
            <button
              key={String(a.id)}
              onClick={() => onSelect(`/media/${a.id}`)}
            >
              {String(a.mime).startsWith("video/") ? (
                <video src={`/media/${a.id}`} preload="metadata" />
              ) : (
                <SiteImage
                  src={`/media/${a.id}?size=small`}
                  alt={String(a.alt || a.name)}
                />
              )}
              <span>{String(a.name)}</span>
            </button>
          ))}
        </div>
        {!assets.length && <p>Upload files in the media library first.</p>}
        <button className="admin-button" onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
}
function InquiryManager() {
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [stage, setStage] = useState("");
  const [selected, setSelected] = useState<Record<string, unknown> | null>(
    null,
  );
  const [notes, setNotes] = useState("");
  const [state, setState] = useState("new");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const query = `q=${encodeURIComponent(q)}&type=${encodeURIComponent(type)}&stage=${encodeURIComponent(stage)}`;
  const load = useCallback(
    () =>
      adminFetch(`/api/admin/inquiries?${query}`)
        .then((d) => setRows(d.inquiries as Record<string, unknown>[]))
        .catch((e) => setError(e.message)),
    [query],
  );
  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [load]);
  return (
    <>
      <div className="inquiry-filters">
        <label>
          <Search size={17} />
          <input
            aria-label="Search inquiries"
            placeholder="Search names, emails, or plans"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <select
          aria-label="Filter inquiry category"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">All inquiry types</option>
          {interests.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <select
          aria-label="Filter inquiry stage"
          value={stage}
          onChange={(e) => setStage(e.target.value)}
        >
          <option value="">All stages</option>
          {["new", "contacted", "pending", "closed"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <a
          className="admin-button ghost"
          href={`/api/admin/inquiries?${query}&export=csv`}
        >
          Export CSV ↗
        </a>
      </div>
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
      <div className="admin-two">
        <section className="admin-panel inquiry-list">
          <div className="admin-panel-heading">
            <h2>Your conversations.</h2>
            <span>{rows.length}</span>
          </div>
          {rows.map((row) => (
            <button
              className={selected?.id === row.id ? "selected" : ""}
              key={String(row.id)}
              onClick={() => {
                setSelected(row);
                setNotes(String(row.notes));
                setState(String(row.stage));
                setNotice("");
              }}
            >
              <div>
                <strong>{String(row.name)}</strong>
                <span>{String(row.interest)}</span>
                <small>
                  {new Date(Number(row.created_at)).toLocaleDateString()}
                </small>
              </div>
              <span className="badge">{String(row.stage)}</span>
            </button>
          ))}
          {!rows.length && (
            <div className="admin-empty">
              <MessagesSquare size={30} />
              <p>No inquiries match these filters.</p>
            </div>
          )}
        </section>
        <section className="admin-panel">
          {selected ? (
            <>
              <span className="eyebrow">PRIVATE INQUIRY DETAILS</span>
              <h2>{String(selected.name)}</h2>
              <a href={`mailto:${selected.email}`}>{String(selected.email)}</a>
              <p className="admin-small">
                Email delivery: {String(selected.status)}
              </p>
              <dl className="inquiry-details">
                {Object.entries(JSON.parse(String(selected.details)))
                  .filter(([key]) => key !== "consent")
                  .map(([key, value]) => (
                    <div key={key}>
                      <dt>{key}</dt>
                      <dd>{String(value || "—")}</dd>
                    </div>
                  ))}
              </dl>
              <label className="admin-field">
                <span>Conversation stage</span>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                >
                  {["new", "contacted", "pending", "closed"].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label className="admin-field">
                <span>Private notes</span>
                <textarea
                  rows={5}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </label>
              <button
                className="admin-button"
                onClick={async () => {
                  try {
                    await adminFetch("/api/admin/inquiries", {
                      method: "POST",
                      body: JSON.stringify({
                        id: selected.id,
                        stage: state,
                        notes,
                      }),
                    });
                    setNotice(
                      "Inquiry updated. Private notes are visible only to administrators.",
                    );
                    await load();
                  } catch (e) {
                    setError((e as Error).message);
                  }
                }}
              >
                <Save size={16} />
                Save inquiry
              </button>
            </>
          ) : (
            <div className="admin-empty">
              <ArrowLeft size={25} />
              <p>Select a conversation to see its details.</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
function UserManager() {
  const [users, setUsers] = useState<Record<string, unknown>[]>([]);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("editor");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const load = () =>
    adminFetch("/api/admin/users").then((d) =>
      setUsers(d.users as Record<string, unknown>[]),
    );
  useEffect(() => {
    load().catch((e) => setError(e.message));
  }, []);
  async function save(email: string, role: string, active: boolean) {
    try {
      await adminFetch("/api/admin/users", {
        method: "POST",
        body: JSON.stringify({ email, role, active }),
      });
      setNotice(
        "Access updated. The person can sign in with their matching ChatGPT account.",
      );
      setError("");
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
  }
  return (
    <section className="admin-panel">
      <h2>A trusted circle.</h2>
      <p>
        Only the owner can authorize accounts. Administrators can publish and
        manage inquiries. Editors can upload media and prepare content drafts.
      </p>
      {error && <div className="admin-alert error">{error}</div>}
      {notice && <div className="admin-alert success">{notice}</div>}
      <form
        className="user-add"
        onSubmit={(e) => {
          e.preventDefault();
          save(email, role, true);
        }}
      >
        <input
          aria-label="Authorized account email"
          type="email"
          required
          placeholder="person@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <select
          aria-label="Account role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="editor">Editor</option>
          <option value="admin">Administrator</option>
        </select>
        <button className="admin-button">Authorize account</button>
      </form>
      {users.map((u) => (
        <div className="user-row" key={String(u.id)}>
          <div>
            <strong>{String(u.email)}</strong>
            <small>
              {String(u.role)} · {u.active ? "Active" : "Disabled"}
            </small>
          </div>
          {u.role !== "owner" && (
            <button
              className="admin-button ghost"
              onClick={() => {
                if (
                  window.confirm(
                    `${u.active ? "Disable" : "Enable"} this account?`,
                  )
                )
                  save(String(u.email), String(u.role), !u.active);
              }}
            >
              {u.active ? "Disable" : "Enable"}
            </button>
          )}
        </div>
      ))}
    </section>
  );
}
