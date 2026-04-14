import Link from "next/link";
import { getDictionary, type Locale } from "@/lib/i18n";

// ISR: revalidate every 60 seconds
export const revalidate = 60;

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = await getDictionary(locale);
  const generatedAt = new Date().toISOString();
  const otherLocale = locale === "ja" ? "en" : "ja";

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-2xl flex-col items-center justify-center gap-8 py-16 px-8">
        <h1 className="text-4xl font-bold text-black dark:text-white">
          {dict.title}
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          {dict.description}
        </p>

        <div className="w-full rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <dl className="space-y-4">
            <div className="flex justify-between">
              <dt className="font-medium text-zinc-500 dark:text-zinc-400">
                {dict.locale}
              </dt>
              <dd className="font-mono text-black dark:text-white">
                {locale}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="font-medium text-zinc-500 dark:text-zinc-400">
                {dict.currentTime}
              </dt>
              <dd className="font-mono text-black dark:text-white">
                {generatedAt}
              </dd>
            </div>
          </dl>
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {dict.revalidateNote}
        </p>

        <Link
          href={`/${otherLocale}`}
          className="rounded-full border border-zinc-300 px-6 py-2 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          {dict.switchLocale}
        </Link>
      </main>
    </div>
  );
}
