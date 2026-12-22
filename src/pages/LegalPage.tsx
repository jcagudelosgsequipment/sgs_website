import { useI18n } from "@/lib/i18n";
import { PRIVACY_SECTIONS, TERMS_SECTIONS } from "@/lib/legalContent";

type LegalPageProps = {
  kind: "privacy" | "terms";
};

export default function LegalPage({ kind }: LegalPageProps) {
  const { t } = useI18n();
  const sections = kind === "privacy" ? PRIVACY_SECTIONS : TERMS_SECTIONS;
  const title = kind === "privacy" ? t("legal.privacy.title") : t("legal.terms.title");

  return (
    <main className="min-h-screen bg-slate-50/70 pb-16">
      <article className="container mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-slate-500">{t("legal.englishOfficial")}</p>
        <div className="mt-8 space-y-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-base font-semibold uppercase tracking-wide text-slate-900">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
