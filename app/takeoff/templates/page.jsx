import Link from 'next/link';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

const URL = `${SITE_URL}/takeoff/templates`;
const TITLE = 'Free Construction Takeoff & Excel BoQ Templates (US CSI, UK NRM2, AU ANZSMM) | Dooza';
const DESC = 'Download 3 free unlocked Excel Bill of Quantities (BoQ) takeoff templates + real colour-coded marked-up PDF samples for US CSI MasterFormat, UK RICS NRM2, and Australian ANZSMM/NATSPEC — zero signup required.';

export const metadata = {
    title: { absolute: TITLE },
    description: DESC,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESC, url: URL, type: 'website' },
};

const TEMPLATES = [
    {
        region: 'United States (Imperial)',
        standard: 'CSI MasterFormat (Div 03–26 · SF, LF, CY, EA)',
        title: 'US CSI MasterFormat Excel Takeoff & BoQ Template',
        desc: 'Unlocked formula-driven Excel workbook with waste % auto-calculations, blank material/labor rate columns (keeps your margins private), and a built-in RFI / Missing Details log — ready for BuildingConnected, PlanHub, Bluebeam, or PlanSwift.',
        xlsx: '/takeoff/templates/US_CSI_MasterFormat_Takeoff_BoQ_Template_Dooza.xlsx',
        xlsxLabel: 'Download US CSI Excel Template (.xlsx)',
        pdf: '/takeoff/sample-drywall-takeoff-markup.pdf',
        pdfLabel: 'View Real Marked-Up Drywall PDF Sample',
        deskHref: '/takeoff',
        deskLabel: 'Get 1st Live US Takeoff Free ($0, 10h) →',
    },
    {
        region: 'United Kingdom (Metric)',
        standard: 'RICS NRM2 / SMM7 & NBS (m², lm, m³, kg/t, nr)',
        title: 'UK RICS NRM2 Metric Excel BoQ Template',
        desc: 'Structured to RICS NRM2 work sections (concrete, masonry, Kingspan roofing, British Gypsum drylining, suspended ceilings, M&E) with automatic waste formulas, blank £ rate columns, and an RFI log tab.',
        xlsx: '/takeoff/templates/UK_NRM2_Metric_BoQ_Template_Dooza.xlsx',
        xlsxLabel: 'Download UK NRM2 Excel Template (.xlsx)',
        pdf: '/takeoff-au/AU_MarkedUp_Takeoff_Sample_WA-10-2026.pdf',
        pdfLabel: 'View Metric Marked-Up PDF Sample',
        deskHref: '/takeoff/uk',
        deskLabel: 'Get 1st Live UK Takeoff Free (£0, 10h) →',
    },
    {
        region: 'Australia (Metric)',
        standard: 'ANZSMM & NATSPEC (m², lm, m³, kg/t, each)',
        title: 'Australian ANZSMM / NATSPEC Metric Excel BoQ Template',
        desc: 'Built for Australian subbies and builders pricing EstimateOne, Buildxact, or CostX tenders — includes Gyprock/Rondo, Colorbond roofing, concreting, painting, and electrical rows with unlocked formulas and an RFI log.',
        xlsx: '/takeoff/templates/AU_ANZSMM_Metric_BoQ_Template_Dooza.xlsx',
        xlsxLabel: 'Download AU ANZSMM Excel Template (.xlsx)',
        pdf: '/takeoff-au/AU_MarkedUp_Takeoff_Sample_WA-10-2026.pdf',
        pdfLabel: 'View Real AU Marked-Up PDF Sample (WA)',
        deskHref: '/takeoff/au',
        deskLabel: 'Get 1st Live AU Takeoff Free ($0, 10h) →',
    },
];

export default function TakeoffTemplatesPage() {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: TITLE,
        description: DESC,
        url: URL,
        publisher: { '@type': 'Organization', name: 'Dooza', url: SITE_URL },
    };

    return (
        <main className="min-h-screen bg-[#FAFAF8] text-[#0F172A]">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
                <nav className="mb-8 flex flex-wrap items-center gap-3 text-sm text-slate-600">
                    <Link href="/takeoff" className="font-semibold text-[#0F766E] hover:underline">US Takeoff Desk</Link>
                    <span>·</span>
                    <Link href="/takeoff/uk" className="font-semibold text-[#0F766E] hover:underline">UK Takeoff Desk</Link>
                    <span>·</span>
                    <Link href="/takeoff/au" className="font-semibold text-[#0F766E] hover:underline">AU Takeoff Desk</Link>
                    <span>·</span>
                    <Link href="/free-takeoff-tool" className="hover:underline">Free PDF Takeoff Tool</Link>
                </nav>

                <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#0F766E] border border-teal-200">
                    Free Unlocked Downloads · Zero Email Gate · Instant Excel + PDF
                </span>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
                    Free Construction Takeoff &amp; Excel BoQ Templates (US CSI, UK NRM2 &amp; AU ANZSMM)
                </h1>
                <p className="mt-4 max-w-3xl text-lg text-slate-600">
                    Download unlocked, formula-ready Excel Bill of Quantities (BoQ) templates plus real colour-coded marked-up PDF samples. Blank unit-rate columns keep your labour rates and supplier margins 100% private. Free to use, share, and cite on construction or quantity surveying resource pages.
                </p>

                <div className="mt-10 grid gap-6">
                    {TEMPLATES.map((t) => (
                        <section key={t.region} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">{t.region}</span>
                                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{t.standard}</span>
                            </div>
                            <h2 className="mt-2 text-2xl font-bold text-[#0F172A]">{t.title}</h2>
                            <p className="mt-2 text-slate-600">{t.desc}</p>
                            <div className="mt-5 flex flex-wrap items-center gap-3">
                                <a
                                    href={t.xlsx}
                                    download
                                    className="inline-flex items-center rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0d655e]"
                                >
                                    {t.xlsxLabel}
                                </a>
                                <a
                                    href={t.pdf}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                                >
                                    {t.pdfLabel}
                                </a>
                                <Link href={t.deskHref} className="ml-auto text-sm font-semibold text-[#0F766E] hover:underline">
                                    {t.deskLabel}
                                </Link>
                            </div>
                        </section>
                    ))}
                </div>

                <section className="mt-12 rounded-2xl bg-[#0F172A] p-8 text-white">
                    <h2 className="text-2xl font-bold">Want your next live bid set measured for free in 10 hours?</h2>
                    <p className="mt-2 max-w-2xl text-slate-300">
                        Skip spending evenings clicking PDFs. Send one real tender set to Dooza Trade Estimating Desk — your first finished takeoff is <strong>$0 / £0 upfront</strong> (no credit card), delivered in 10 hours with unlocked Excel quantities, colour-coded PDF markups, and a <strong>100% refund + $100 / £80 accuracy penalty guarantee</strong>.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link href="/takeoff" className="rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d655e]">US Desk ($499/mo)</Link>
                        <Link href="/takeoff/uk" className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-100">UK Desk (£399/mo)</Link>
                        <Link href="/takeoff/au" className="rounded-lg border border-slate-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800">AU Desk ($499/mo)</Link>
                    </div>
                </section>
            </div>
        </main>
    );
}
