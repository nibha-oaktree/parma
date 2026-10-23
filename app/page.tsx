import { HomeView } from "@/components/home-view";
import { publishedOne, publicMedia } from "@/lib/cms-server";
import { homepageDefault } from "@/lib/cms-shared";
export const dynamic = "force-dynamic";
export default async function Home() {
  return (
    <HomeView
      home={(await publishedOne("homepage", "home")) || homepageDefault}
      life={await publicMedia("COMMUNITY")}
    />
  );
}
