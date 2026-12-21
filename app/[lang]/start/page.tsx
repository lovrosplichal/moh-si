import { permanentRedirect } from "next/navigation";
import { localizedPath } from "../../i18n";

export default async function StartPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  permanentRedirect(localizedPath(lang, "home"));
}
