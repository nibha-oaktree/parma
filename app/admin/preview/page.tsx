import Link from "@/components/site-link";
import { requireAdmin } from "@/lib/admin-auth";
import { records } from "@/lib/cms-server";
import { resourceName } from "@/lib/cms-actions";
import { HomeView } from "@/components/home-view";
import { PageHero } from "@/components/site-sections";
import { Markdown } from "@/components/public-cms";
import { photos } from "@/lib/content";
export default async function Preview({
  searchParams,
}: {
  searchParams: Promise<{ resource?: string; id?: string }>;
}) {
  await requireAdmin();
  const p = await searchParams;
  const resource = resourceName(p.resource || "homepage");
  const row = (await records(resource)).find((x) => x.id === p.id);
  if (!row)
    return (
      <div className="admin-gate">
        <h1>Save a draft first.</h1>
        <p>Return to the editor to save this content.</p>
      </div>
    );
  const d = row.draft;
  return (
    <div className="admin-preview">
      <div className="admin-preview-banner">
        <strong>
          PRIVATE DRAFT PREVIEW · This content is not being published.
        </strong>
        <Link href={`/admin/${resource}`}>Back to editor ↗</Link>
      </div>
      {resource === "homepage" ? (
        <HomeView home={d} />
      ) : (
        <>
          <PageHero
            eyebrow={`DRAFT / ${resource.toUpperCase()}`}
            title={String(d.title || d.name || "Site settings")}
            intro={String(d.description || d.excerpt || d.tagline || "")}
            image={String(d.image || d.logo || photos.forest)}
          />
          <article className="admin-preview-article">
            {resource === "journal" ? (
              <Markdown text={String(d.body)} />
            ) : (
              <dl className="inquiry-details">
                {Object.entries(d)
                  .filter(
                    ([key]) =>
                      !["image", "gallery", "logo", "favicon"].includes(key),
                  )
                  .map(([key, value]) => (
                    <div key={key}>
                      <dt>{key}</dt>
                      <dd>
                        {Array.isArray(value)
                          ? value.join(", ")
                          : String(value)}
                      </dd>
                    </div>
                  ))}
              </dl>
            )}
          </article>
        </>
      )}
    </div>
  );
}
