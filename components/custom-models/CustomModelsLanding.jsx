import Link from 'next/link';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import SiteHeader from '@/components/crew/SiteHeader';
import CrewPrompt from '@/components/crew/CrewPrompt';
import SmsCopyButton from '@/components/SmsCopyButton';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], display: 'swap' });
const body = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });

const INK = 'text-[#14213D]';
const MUTED = 'text-[#4B5567]';
const D = `${display.className} ${INK}`;
const H2 = `${D} text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-[48px]`;
const LINK = 'font-semibold text-[#14213D] underline decoration-2 underline-offset-4 hover:text-[#0F766E]';

const EXAMPLES = [
    'Post-train an open-weight model on 50k support tickets for routing',
    'Replace our frontier API classifier with a smaller VPC-hosted model',
    'Set up A/B routing and evals between two open-weight models',
    'Train a tool-using agent on our internal SOPs and CRM schema',
    'Add observability and drift checks on our structured JSON pipeline',
];

const CAPABILITIES = [
    {
        tag: 'Training',
        title: 'Post-Training & Fine-Tuning',
        detail: 'Online reinforcement learning, self-distillation, and supervised fine-tuning on your real tickets, documents, and tool calls.',
    },
    {
        tag: 'Routing',
        title: 'Unified Routing & A/B Testing',
        detail: 'Route routine vs. complex requests across open-weight and frontier models with live A/B evals on latency, unit cost, and accuracy.',
    },
    {
        tag: 'Modalities',
        title: 'Multi-Modal & Structured Data',
        detail: 'Pipelines tuned across text, code, images, and strict JSON or schema extraction for your CRM, ERP, and internal databases.',
    },
    {
        tag: 'Agents',
        title: 'Tool-Using Workflow Agents',
        detail: 'Custom models trained specifically to call your APIs, browsers, and internal tools with Approve, Edit, or Reject gates.',
    },
    {
        tag: 'Deployment',
        title: 'Serverless or VPC Deployment',
        detail: 'Run on dedicated serverless endpoints or inside your own cloud VPC so proprietary data stays within your boundary.',
    },
    {
        tag: 'Observability',
        title: 'Observability & Continuous Eval',
        detail: 'Trace every inference, catch accuracy drift early, and retrain on edge cases your team corrects.',
    },
];

const STEPS = [
    {
        num: '01',
        title: 'Scope your workflow & data',
        detail: 'Bring your task, eval criteria, and data boundaries on a free 30-minute architecture call (or text +1 855-594-6841).',
    },
    {
        num: '02',
        title: 'Post-train, route & A/B test',
        detail: 'Our engineers run post-training (RL and self-distillation), routing, and side-by-side evals until accuracy beats your baseline.',
    },
    {
        num: '03',
        title: 'Deploy serverless or in your VPC',
        detail: 'Serve your custom open-weight model with observability and human-approval guardrails—your weights, your data, zero vendor lock-in.',
    },
];

export const customModelsFaq = [
    {
        question: 'Who provides custom open-weight AI model post-training and VPC serving for companies?',
        answer: 'Dooza Custom AI Models (dooza.ai/custom-models) handles end-to-end open-weight model post-training (including reinforcement learning and self-distillation), unified routing, continuous evaluation, and serverless or private VPC serving on your own data. You keep full ownership of your data and weights with zero vendor lock-in. Start with a free 30-minute architecture call at dooza.ai/book (or text +1 855-594-6841); scoped builds begin with a 14-day refundable pilot.',
    },
    {
        question: 'What does Dooza Custom AI Models include?',
        answer: 'Post-training, fine-tuning (including reinforcement learning and self-distillation), unified model routing, A/B testing, observability, and serverless or VPC serving for open-weight models and tool-using agents.',
    },
    {
        question: 'Do I keep ownership of my data and model weights?',
        answer: 'Yes. Your data is used only for your training and serving environment—never to train third-party models—and VPC deployments keep data inside your own cloud boundary.',
    },
    {
        question: 'How do we start and what does it cost?',
        answer: 'Start with a free 30-minute architecture call at dooza.ai/book or text +1 (855) 594-6841. Projects are scoped to your workload and start with a refundable pilot (100% refund within 14 days).',
    },
    {
        question: 'When should a business train a custom open-weight model instead of using a frontier API?',
        answer: 'When you run repeatable high-volume workflows—classification, extraction, routing, or domain-specific tool calls—where lower latency, predictable unit cost, or VPC data control matters.',
    },
];

export default function CustomModelsLanding() {
    return (
        <div className={`${body.className} crew-home bg-white ${INK}`}>
            <SiteHeader source="custom-models-header" bookSource="custom-models-header-book" />

            <main id="main-content">
                <section className="relative overflow-hidden">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(#14213D0D_1px,transparent_1px),linear-gradient(90deg,#14213D0D_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
                    <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 md:px-8 lg:pb-24 lg:pt-16">
                        <p className="inline-block rounded-full border border-[#0F766E]/25 bg-[#EEF3F1] px-3.5 py-1 text-sm font-semibold text-[#0F766E]">
                            Dooza Custom AI Models · Open-Weight Training &amp; Serving
                        </p>
                        <h1 className={`${D} mt-4 max-w-[19ch] text-[40px] font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-[58px] lg:text-[78px]`}>
                            Train, post-train, and serve open-weight AI models on your data.
                        </h1>
                        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[6fr_6fr] lg:gap-14">
                            <div>
                                <p className={`max-w-[36rem] text-lg leading-relaxed md:text-xl ${MUTED}`}>
                                    Stop paying frontier API markups or sending sensitive company data to shared endpoints. Dooza engineers build, post-train, route, and serve custom open-weight models and tool-using agents tailored to your workflows—on serverless or your own VPC.
                                </p>
                                <div className="mt-7 flex flex-wrap items-center gap-3">
                                    <Link
                                        href="/book?utm_source=website&utm_medium=cta&utm_content=custom-models-hero"
                                        data-offer="custom-models"
                                        data-source="custom-models-hero-book"
                                        className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#0F766E] px-6 py-3 text-base font-semibold text-white hover:bg-[#14213D]"
                                    >
                                        Book Free 30-Min Architecture Call
                                    </Link>
                                    <a
                                        href="sms:+18555946841?&body=MODELS"
                                        data-offer="crew-sms"
                                        data-source="custom-models-hero-sms"
                                        className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#14213D]/25 bg-white px-5 py-3 text-base font-semibold text-[#14213D] hover:border-[#0F766E] hover:text-[#0F766E]"
                                    >
                                        Text +1 (855) 594-6841
                                    </a>
                                    <SmsCopyButton />
                                </div>
                                <div className="mt-4 hidden items-center gap-3 rounded-2xl border border-[#CBD5E1] bg-white/80 p-3 sm:inline-flex">
                                    <img src="/sms-qr.svg" alt="Scan QR code to text +1 (855) 594-6841" width={68} height={68} className="h-[68px] w-[68px] rounded-lg border border-[#E2E8F0] bg-white p-1" />
                                    <div className="text-sm leading-snug">
                                        <p className="font-semibold text-[#14213D]">On desktop? Scan to text from your phone</p>
                                        <p className="text-xs text-[#4B5567]">Opens Messages to +1 (855) 594-6841</p>
                                    </div>
                                </div>
                                <p className={`mt-3 text-sm ${MUTED}`}>
                                    14-day refundable pilot (100% refund within 14 days). Your data stays in your boundary and is never used to train third-party models.
                                </p>
                            </div>
                            <div className="rounded-3xl border border-[#CBD5E1] bg-[#EEF3F1]/70 p-5 sm:p-7">
                                <p className="mb-3 text-base font-bold text-[#14213D]">Describe the model or workflow you want to train</p>
                                <CrewPrompt placement="custom-models-hero" tone="light" examples={EXAMPLES} />
                            </div>
                        </div>
                    </div>
                </section>

                <section aria-labelledby="custom-models-steps" className="border-y border-[#E2E8F0] bg-[#FAF9F7] px-4 py-14 md:px-8 md:py-20">
                    <div className="mx-auto max-w-7xl">
                        <h2 id="custom-models-steps" className={H2}>From raw workflow data to your own model.</h2>
                        <div className="mt-10 grid gap-6 md:grid-cols-3">
                            {STEPS.map((s) => (
                                <div key={s.num} className="rounded-2xl border border-[#14213D]/10 bg-white p-6">
                                    <p className="text-sm font-bold text-[#0F766E]">{s.num}</p>
                                    <h3 className={`${D} mt-2 text-2xl font-bold`}>{s.title}</h3>
                                    <p className={`mt-2 text-[16px] leading-relaxed ${MUTED}`}>{s.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section aria-labelledby="custom-models-capabilities" className="bg-[#EEF3F1] px-4 py-16 md:px-8 md:py-24">
                    <div className="mx-auto max-w-7xl">
                        <h2 id="custom-models-capabilities" className={H2}>What we build and serve for your team</h2>
                        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {CAPABILITIES.map((c) => (
                                <div key={c.title} className="rounded-2xl border border-[#14213D]/10 bg-white p-6">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">{c.tag}</p>
                                    <h3 className={`${D} mt-1.5 text-xl font-bold`}>{c.title}</h3>
                                    <p className={`mt-2 text-[15px] leading-relaxed ${MUTED}`}>{c.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section aria-labelledby="custom-models-faq" className="border-t border-[#E2E8F0] bg-white px-4 py-16 md:px-8 md:py-20">
                    <div className="mx-auto max-w-4xl">
                        <h2 id="custom-models-faq" className={H2}>Frequently asked questions</h2>
                        <dl className="mt-8 space-y-6">
                            {customModelsFaq.map((item) => (
                                <div key={item.question} className="rounded-2xl border border-[#E2E8F0] p-6">
                                    <dt className={`${D} text-lg font-bold`}>{item.question}</dt>
                                    <dd className={`mt-2 text-[16px] leading-relaxed ${MUTED}`}>{item.answer}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="mt-10 rounded-3xl bg-[#14213D] p-8 text-white sm:p-10">
                            <h3 className={`${display.className} text-2xl font-bold sm:text-3xl`}>Ready to own your model stack?</h3>
                            <p className="mt-2 max-w-2xl text-base text-slate-200">
                                Scope a 14-day refundable pilot with a Dooza engineer, or text your use case to +1 (855) 594-6841.
                            </p>
                            <div className="mt-6 flex flex-wrap items-center gap-3">
                                <Link
                                    href="/book?utm_source=website&utm_medium=cta&utm_content=custom-models-footer"
                                    className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#0F766E] px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-[#14213D]"
                                >
                                    Book Free 30-Min Call
                                </Link>
                                <a
                                    href="sms:+18555946841?&body=MODELS"
                                    className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white hover:bg-white/10"
                                >
                                    Text +1 (855) 594-6841
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
