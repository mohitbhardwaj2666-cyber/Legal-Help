import { Link, useParams } from 'react-router-dom';
import { guideIndex, guidePath, guides, type GuideLanguage } from '../data/legalGuides';

export function LegalGuidesView({ language }: { language: GuideLanguage }) {
  const { slug } = useParams();
  const guide = slug && Object.hasOwn(guides, slug) ? guides[slug] : undefined;
  const labels = guideIndex[language];
  const copy = guide?.copy[language] ?? labels;
  const otherLanguage = language === 'en' ? 'hi' : 'en';
  const otherLabel = language === 'en' ? 'हिन्दी' : 'English';

  return (
    <div lang={language} className="flex-grow bg-slate-50 px-4 py-10 sm:px-6 sm:py-14 print:bg-white print:p-0">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between gap-4 text-sm font-semibold text-slate-700 print:hidden">
          <Link to={guide ? guidePath(language) : '/blog'} className="underline underline-offset-4">
            {guide ? labels.title : language === 'en' ? 'All articles' : 'सभी लेख'}
          </Link>
          <Link to={guidePath(otherLanguage, slug)} lang={otherLanguage} hrefLang={otherLanguage} className="rounded-md border border-slate-300 bg-white px-4 py-2 hover:border-amber-700">
            {otherLabel}
          </Link>
        </div>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 print:border-0 print:p-0 print:shadow-none">
          <h1 className="font-display text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">{copy.title}</h1>
          <p className="mt-4 leading-7 text-slate-700">{copy.description}</p>
          {guide && (
            <>
              <section className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 print:bg-white">
                <h2 className="text-xl font-semibold text-slate-950">{labels.checklist}</h2>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-slate-700">
                  {guide.copy[language].checklist.map(item => <li key={item}>{item}</li>)}
                </ul>
              </section>
              <div className="mt-8 space-y-6">
                {guide.copy[language].sections.map(section => (
                  <section key={section.heading}>
                    <h2 className="text-xl font-semibold text-slate-950">{section.heading}</h2>
                    <p className="mt-2 leading-7 text-slate-700">{section.text}</p>
                  </section>
                ))}
              </div>
              <section className="mt-8 border-t border-slate-200 pt-6">
                <h2 className="text-xl font-semibold text-slate-950">{labels.sources}</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {guide.sources.map(source => <li key={source.href}><a href={source.href} className="text-amber-900 underline">{source.label[language]}</a></li>)}
                </ul>
              </section>
              {slug === 'cheque-bounce-notice-checklist' && (
                <a href="/legal-tools/cheque-bounce" hrefLang="en" className="mt-6 inline-block text-sm font-semibold text-amber-900 underline print:hidden">
                  {language === 'en' ? 'Estimate notice and payment dates' : 'नोटिस और भुगतान की तारीखों का अनुमान (अंग्रेज़ी)'}
                </a>
              )}
              <p className="mt-6 text-sm leading-6 text-slate-600">{labels.disclaimer}</p>
              <button type="button" onClick={() => window.print()} className="mt-5 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:border-amber-700 print:hidden">
                {language === 'en' ? 'Print this checklist' : 'चेकलिस्ट प्रिंट करें'}
              </button>
            </>
          )}
          <section aria-label={labels.related} className="mt-8 border-t border-slate-200 pt-6 print:hidden">
            {guide && <h2 className="mb-4 text-xl font-semibold text-slate-950">{labels.related}</h2>}
            <ul className="grid gap-3">
              {Object.entries(guides).filter(([key]) => key !== slug).map(([key, entry]) => (
                <li key={key}>
                  <Link to={guidePath(language, key)} className="block rounded-lg border border-slate-200 p-4 hover:border-amber-700">
                    <span className="font-semibold text-slate-950">{entry.copy[language].title}</span>
                    <span className="mt-1 block text-sm leading-6 text-slate-700">{entry.copy[language].description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
