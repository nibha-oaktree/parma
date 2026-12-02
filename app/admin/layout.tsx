import type { Metadata } from "next";
import { adminIdentity } from "@/lib/admin-auth";
import {
  getChatGPTUser,
  chatGPTSignInPath,
  chatGPTSignOutPath,
} from "@/app/chatgpt-auth";
import "./admin.css";
import { BrandMark } from "@/components/brand-mark";
export const metadata: Metadata = {
  title: "Private Dashboard",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getChatGPTUser();
  if (!user)
    return (
      <section className="admin-gate">
        <div className="admin-gate-brand"><BrandMark /></div>
        <span className="eyebrow">PARMA by Nibha / PRIVATE STUDIO</span>
        <h1>
          A space to
          <br />
          shape what’s next.
        </h1>
        <p>
          Sign in with the ChatGPT account authorized by the property owner.
        </p>
        <a className="button" href={chatGPTSignInPath("/admin")} target="_top">
          Sign in with ChatGPT ↗
        </a>
        <p className="fineprint">
          This is a private dashboard. There is no public administrator
          registration.
        </p>
      </section>
    );
  let admin;
  try {
    admin = await adminIdentity();
  } catch {
    return (
      <section className="admin-gate">
        <div className="admin-gate-brand"><BrandMark /></div>
        <h1>Setup required.</h1>
        <p>
          The dashboard database is not available yet. Apply the content
          migrations before signing in.
        </p>
      </section>
    );
  }
  if (!admin)
    return (
      <section className="admin-gate">
        <div className="admin-gate-brand"><BrandMark /></div>
        <span className="eyebrow">PRIVATE ACCESS</span>
        <h1>
          This account
          <br />
          hasn’t been invited.
        </h1>
        <p>Your signed-in account is not authorized to manage PARMA by Nibha.</p>
        <a className="button" href={chatGPTSignOutPath("/admin")} target="_top">
          Use another account ↗
        </a>
      </section>
    );
  return <>{children}</>;
}
