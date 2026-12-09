import { notFound } from 'next/navigation';
import TalkNowStrip from '@/components/TalkNowStrip';
import CrewBlogBar from '@/components/CrewBlogBar';
import { cache } from 'react';
import { SITE_URL } from '../../../lib/site';
import { blogPosts, generateArticleSchema, generateFAQSchema, generateBreadcrumbSchema } from '../../../lib/blogData';
import { supabaseServer } from '../../../lib/supabaseServer';
import mergedBlogPosts from '../../../lib/mergedBlogPosts.json';
import { dbToPost } from '../../../lib/blogTransform';
import DynamicBlogContent from './DynamicBlogContent';

// Import all blog post components
import AIEmployeesTransformingBusinessContent from './AIEmployeesTransformingBusinessContent';
import AiAgentsVsAgenticAiContent from './AiAgentsVsAgenticAiContent';
import SurferSeoVsAhrefsContent from './SurferSeoVsAhrefsContent';
import BetterThanMotionContent from './BetterThanMotionContent';
import SeoForDoctorsDentistsContent from './SeoForDoctorsDentistsContent';
import AiForRealEstateAgentsContent from './AiForRealEstateAgentsContent';
import AiCopywritingToolsContent from './AiCopywritingToolsContent';
import SmallBusinessMarketingToolsContent from './SmallBusinessMarketingToolsContent';
import SeoToolsSmallBusinessContent from './SeoToolsSmallBusinessContent';
import MarketingAutomationToolsContent from './MarketingAutomationToolsContent';
import ContentMarketingToolsContent from './ContentMarketingToolsContent';
import WhatIsClawdbotContent from './WhatIsClawdbotContent';
import WhatIsMoltbotContent from './WhatIsMoltbotContent';
import MoltbotAlternativesContent from './MoltbotAlternativesContent';
import LindyAiAlternativeContent from './LindyAiAlternativeContent';
import AiEmployeesVsVirtualAssistantsContent from './AiEmployeesVsVirtualAssistantsContent';
import AiToolsForSolopreneursContent from './AiToolsForSolopreneursContent';
import WhatIsOpenClawContent from './WhatIsOpenClawContent';
import AiEmployeesOpenclawBusinessContent from './AiEmployeesOpenclawBusinessContent';
import AutomateBusinessProcessesContent from './AutomateBusinessProcessesContent';
import BestAiReceptionistContent from './BestAiReceptionistContent';
import AiStaffingContent from './AiStaffingContent';
import BuildA20xCompanyContent from './BuildA20xCompanyContent';
import HerEntireTeamWasAiContent from './HerEntireTeamWasAiContent';
import AiSalesAgentGuideContent from './AiSalesAgentGuideContent';
import OpenclawVsDoozaContent from './OpenclawVsDoozaContent';
import AiAppointmentSetterContent from './AiAppointmentSetterContent';
import AiAgentLinkedinLeadGenerationContent from './AiAgentLinkedinLeadGenerationContent';
import AutomateEmployeePerformanceReviewsContent from './AutomateEmployeePerformanceReviewsContent';
import AiLegalAssistantContent from './AiLegalAssistantContent';
import OutrankVsDoozaRankyContent from './OutrankVsDoozaRankyContent';
import AiForWoocommerceStoreContent from './AiForWoocommerceStoreContent';
import VirtualVsHumanContent from './VirtualVsHumanContent';
import AiChatbotWoocommerceContent from './AiChatbotWoocommerceContent';
import AiForShopifyStoreContent from './AiForShopifyStoreContent';
import DoozaItAndResellContent from './DoozaItAndResellContent';
import BestAiChatbotShopifyContent from './BestAiChatbotShopifyContent';
import RedditAgentDoozaWorkspaceGuideContent from './RedditAgentDoozaWorkspaceGuideContent';
import ClaudeCoworkVsDoozaContent from './ClaudeCoworkVsDoozaContent';
import PerplexityComputerVsDoozaContent from './PerplexityComputerVsDoozaContent';
import AccioWorkVsDoozaContent from './AccioWorkVsDoozaContent';
import HatrioAiCanadaPartnershipContent from './HatrioAiCanadaPartnershipContent';
import ReplaceVaWithAiContent from './ReplaceVaWithAiContent';
import DoozaVsLindyAiContent from './DoozaVsLindyAiContent';
import BestAiAgenticAiToolForAutomationUsaContent from './BestAiAgenticAiToolForAutomationUsaContent';
import OutrankSoAlternativeContent from './OutrankSoAlternativeContent';
import EmailAutomationDoozaContent from './EmailAutomationDoozaContent';
import InstantlyAlternativeContent from './InstantlyAlternativeContent';
import SmartleadAlternativeAiNativeApplicationContent from './SmartleadAlternativeAiNativeApplicationContent';
import MakeugcAlternativeContent from './MakeugcAlternativeContent';
import RevidAlternativeContent from './RevidAlternativeContent';
import GraphEngineeringContent from './GraphEngineeringContent';

// Map slugs to components
const BLOG_COMPONENTS = {
    'ai-employees-transforming-small-business': AIEmployeesTransformingBusinessContent,
    'ai-agents-vs-agentic-ai': AiAgentsVsAgenticAiContent,
    'surfer-seo-vs-ahrefs': SurferSeoVsAhrefsContent,
    'better-than-motion': BetterThanMotionContent,
    'seo-for-doctors-dentists': SeoForDoctorsDentistsContent,
    'ai-for-real-estate-agents': AiForRealEstateAgentsContent,
    'ai-copywriting-tools': AiCopywritingToolsContent,
    'small-business-marketing-tools': SmallBusinessMarketingToolsContent,
    'seo-tools-small-business': SeoToolsSmallBusinessContent,
    'marketing-automation-tools': MarketingAutomationToolsContent,
    'content-marketing-tools': ContentMarketingToolsContent,
    'what-is-clawdbot': WhatIsClawdbotContent,
    'what-is-moltbot': WhatIsMoltbotContent,
    'moltbot-alternatives': MoltbotAlternativesContent,
    'lindy-ai-alternative': LindyAiAlternativeContent,
    'ai-employees-vs-virtual-assistants': AiEmployeesVsVirtualAssistantsContent,
    'ai-tools-for-solopreneurs': AiToolsForSolopreneursContent,
    'what-is-openclaw': WhatIsOpenClawContent,
    'ai-employees-openclaw-business': AiEmployeesOpenclawBusinessContent,
    'automate-business-processes': AutomateBusinessProcessesContent,
    'best-ai-receptionist': BestAiReceptionistContent,
    'ai-staffing': AiStaffingContent,
    'build-a-20x-company': BuildA20xCompanyContent,
    'her-entire-team-was-ai': HerEntireTeamWasAiContent,
    'ai-sales-agent-guide': AiSalesAgentGuideContent,
    'openclaw-vs-dooza': OpenclawVsDoozaContent,
    'ai-appointment-setter': AiAppointmentSetterContent,
    'ai-agent-linkedin-lead-generation': AiAgentLinkedinLeadGenerationContent,
    'automate-employee-performance-reviews': AutomateEmployeePerformanceReviewsContent,
    'ai-legal-assistant': AiLegalAssistantContent,
    'outrank-vs-dooza-ranky': OutrankVsDoozaRankyContent,
    'ai-for-woocommerce-store': AiForWoocommerceStoreContent,
    'virtual-vs-human': VirtualVsHumanContent,
    'ai-chatbot-woocommerce': AiChatbotWoocommerceContent,
    'ai-for-shopify-store': AiForShopifyStoreContent,
    'dooza-it-and-resell': DoozaItAndResellContent,
    'best-ai-chatbot-shopify': BestAiChatbotShopifyContent,
    'reddit-agent-dooza-workspace-guide': RedditAgentDoozaWorkspaceGuideContent,
    'claude-cowork-vs-dooza': ClaudeCoworkVsDoozaContent,
    'perplexity-computer-vs-dooza': PerplexityComputerVsDoozaContent,
    'accio-work-vs-dooza': AccioWorkVsDoozaContent,
    'hatrio-ai-canada-partnership': HatrioAiCanadaPartnershipContent,
    'replace-va-with-ai': ReplaceVaWithAiContent,
    'dooza-vs-lindy-ai': DoozaVsLindyAiContent,
    'best-ai-agentic-ai-tool-for-automation-in-usa': BestAiAgenticAiToolForAutomationUsaContent,
    'outrank-so-alternative': OutrankSoAlternativeContent,
    'email-automation-dooza': EmailAutomationDoozaContent,
    'instantly-ai-alternative': InstantlyAlternativeContent,
    'smartlead-alternative-ai-native-application': SmartleadAlternativeAiNativeApplicationContent,
    'makeugc-alternative': MakeugcAlternativeContent,
    'revid-ai-alternative': RevidAlternativeContent,
    'karpathy-loop-graph-engineering': GraphEngineeringContent,
};

// Blog content changes deliberately through the admin flow, so keep generated
// article pages cached long enough that crawlers do not trigger database-backed renders.
export const revalidate = 86400; // build-stamp 2026-11-02-app-cta-c
export const dynamicParams = false;

// Generate static params for all blog posts
export async function generateStaticParams() {
    let dynamicSlugs = [];
    try {
        const { data, error } = await supabaseServer
            .from('blog_articles')
            .select('slug');

        if (!error && data) {
            dynamicSlugs = data.map((post) => post.slug).filter((slug) => slug && !mergedBlogPosts[slug]);
        }
    } catch {
        dynamicSlugs = [];
    }

    const slugs = new Set([
        ...blogPosts.map((post) => post.slug),
        ...dynamicSlugs,
    ]);

    return [...slugs].map((slug) => ({ slug }));
}

// Fetch dynamic post from Supabase
const getDynamicPost = cache(async (slug) => {
    try {
        const { data, error } = await supabaseServer
            .from('blog_articles')
            .select('*')
            .eq('slug', slug)
            .single();

        if (error || !data) return null;
        return dbToPost(data);
    } catch {
        return null;
    }
});

const BLOG_SEO_TITLE_MAX_LENGTH = 56;
const BLOG_SEO_DESCRIPTION_MAX_LENGTH = 155;
const TRAILING_STOP_WORDS = new Set([
    'a',
    'an',
    'and',
    'as',
    'at',
    'every',
    'for',
    'from',
    'in',
    'into',
    'no',
    'of',
    'on',
    'or',
    'the',
    'to',
    'with',
    'without',
]);

function cleanTruncatedText(value) {
    let cleaned = value
        .replace(/\s+\([^)]*$/g, '')
        .replace(/\s+\[[^\]]*$/g, '')
        .replace(/[\s.,:;!?|—-]+$/g, '');

    let words = cleaned.split(/\s+/);
    while (words.length > 1) {
        const lastWord = words[words.length - 1].toLowerCase().replace(/[^a-z0-9]/g, '');
        if (!TRAILING_STOP_WORDS.has(lastWord)) break;
        words = words.slice(0, -1);
    }

    cleaned = words.join(' ').replace(/[\s.,:;!?|—-]+$/g, '');

    const lastSeparator = Math.max(cleaned.lastIndexOf(':'), cleaned.lastIndexOf('—'));
    if (lastSeparator > 0 && cleaned.length - lastSeparator <= 14) {
        cleaned = cleaned.slice(0, lastSeparator).trim();
    }

    return cleaned;
}

function truncateAtWord(value, maxLength) {
    if (!value) return value;

    const normalized = value.replace(/\s+/g, ' ').trim();
    if (normalized.length <= maxLength) return normalized;

    const truncated = normalized.slice(0, maxLength + 1);
    const lastSpace = truncated.lastIndexOf(' ');
    const safeText = normalized.slice(0, lastSpace > 0 ? lastSpace : maxLength);

    return cleanTruncatedText(safeText);
}

function getPostSeoTitle(post) {
    return truncateAtWord(post.seoTitle || post.title, BLOG_SEO_TITLE_MAX_LENGTH);
}

function getPlainTextFromHtml(html) {
    if (!html) return '';

    return html
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]*>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&#x27;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/\s+/g, ' ')
        .trim();
}

function getPostSeoDescription(post) {
    const fallbackDescription = getPlainTextFromHtml(post.content);

    return truncateAtWord(
        post.seoDescription || post.excerpt || fallbackDescription || post.title,
        BLOG_SEO_DESCRIPTION_MAX_LENGTH,
    );
}

// TalkNowStrip offer per post: customer-support posts sell Dooza AI customer support (Sibi 10-21 20:06).
const SUPPORT_SLUGS = new Set([
    ...blogPosts.filter(p => p.category === 'Customer Support Automation').map(p => p.slug),
    'gorgias-pricing', 'gorgias-ai', 'customer-service-outsourcing-cost', 'best-customer-service-outsourcing-companies',
    'customer-support-workflow-automation', 'ai-chatbot-vs-ai-employee-customer-support',
    'ai-customer-support-automation-small-business', 'deploy-ai-customer-support-agent-without-coding',
    'ai-helpdesk-automation-what-to-automate-first', 'automating-customer-support-emails-with-ai', 'ai-customer-support-for-ecommerce-stores',
    'done-for-you-ai-customer-support-deployment', 'customer-support-automation-checklist', 'ai-support-ticket-triage',
    'ai-first-response-automation-customer-service', 'ai-customer-support-escalation-workflow', 'ai-faq-automation-customer-support',
    'ai-customer-support-service-businesses', 'gmail-support-automation-with-ai', 'ai-support-reporting-daily-summaries',
    'ai-order-status-support-automation', 'ai-customer-service-implementation-plan', 'best-ai-agents-for-customer-support',
    'conversational-ai-for-customer-support', 'generative-ai-for-customer-support', 'generative-ai-customer-support',
    'automated-customer-support-system', 'customer-service-and-support-automation',
]);
const stripOffer = (slug) => (slug === 'best-ai-receptionist' ? 'receptionist' : SUPPORT_SLUGS.has(slug) ? 'support' : 'crew');

// Inline Crew box before the 2nd H2 on the top-click posts (trial inline-crew-box, 2026-10-30): since 10-23 the
// end-of-post strip sent 77 visits and 0 humans to Crew, so most readers never reach it. Other crew posts = control.
const INLINE_CREW_SLUGS = new Set([
    'kurzgesagt-ai-crossed-the-line', 'how-to-choose-perfect-ai-assistant-names', 'laziest-way-to-make-money-with-ai',
    'claude-made-video-western-civilization', 'iphone-second-gpu-macbook-local-ai', 'claude-code-universal-modder-game-mods',
    'pewdiepie-openai-ban-ai-distillation', 'thinnest-tech-2026-mrwhosetheboss', 'anthropic-2-trillion-valuation-vs-samsung',
]);
function withInlineCrew(post, slug) {
    if (!INLINE_CREW_SLUGS.has(slug) || !post?.content) return post;
    const heads = [...post.content.matchAll(/<h[12]\b/gi)];
    if (heads.length < 2) return post;
    const href = `https://crew.dooza.ai/?utm_source=dooza&utm_medium=page&utm_content=inline-blog_${slug}`;
    const box = `<aside class="not-prose my-8 rounded-xl border border-teal-200 bg-teal-50 p-5" data-offer="crew" data-source="inline-blog_${slug}">`
        + `<p class="m-0 text-base text-slate-800"><strong>Dooza Crew (our product):</strong> give an AI employee a job in plain words and it works on its own computer and browser, takes your phone calls, and asks before it sends or pays anything.</p>`
        + `<p class="mt-3 mb-0 flex flex-wrap items-center gap-3"><a href="sms:+18555946841" data-offer="crew-sms" data-source="inline-blog_${slug}" class="inline-block rounded-lg bg-[#0F766E] px-5 py-2.5 font-semibold text-white no-underline hover:bg-[#115E59]">Text +1 (855) 594-6841 (no sign-up)</a><a href="${href}" data-offer="crew" data-source="inline-blog_${slug}" class="text-sm font-semibold text-[#0F766E] underline">Or get the app</a></p></aside>`;
    const i = heads[1].index;
    return { ...post, content: post.content.slice(0, i) + box + post.content.slice(i) };
}

// Generate metadata for each blog post
export async function generateMetadata({ params }) {
    const { slug } = await params;

    // Check static posts first
    let post = blogPosts.find(p => p.slug === slug);

    // Fall back to dynamic post
    if (!post) {
        post = await getDynamicPost(slug);
    }

    // Missing posts must return a real 404, not a 200 "not found" page.
    // Don't add a loading.jsx above this route: its Suspense boundary starts
    // streaming a 200 before notFound() can set the status.
    if (!post) {
        notFound();
    }

    const seoTitle = getPostSeoTitle(post);
    const seoDescription = getPostSeoDescription(post);
    const socialImage = post.image
        ? (post.image.startsWith('http') ? post.image : `${SITE_URL}${post.image}`)
        : `${SITE_URL}/logo.png`;

    const metadata = {
        title: seoTitle,
        description: seoDescription,
        keywords: post.tags?.join(', '),
        alternates: {
            canonical: `${SITE_URL}/blog/${slug}`,
        },
        openGraph: {
            title: seoTitle,
            description: seoDescription,
            url: `${SITE_URL}/blog/${slug}`,
            type: 'article',
            publishedTime: post.date,
            modifiedTime: post.modifiedDate || post.date,
            authors: [post.author],
            images: [
                {
                    url: socialImage,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                }
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: seoTitle,
            description: seoDescription,
            images: [socialImage],
        },
    };

    if (post.noindex) {
        metadata.robots = { index: false, follow: true };
    }

    return metadata;
}

export default async function BlogPostPage({ params }) {
    const { slug } = await params;

    // 1. Check static posts first
    const staticPost = blogPosts.find(p => p.slug === slug);
    const BlogComponent = BLOG_COMPONENTS[slug];

    if (staticPost && BlogComponent) {
        // Render static blog with a custom component.
        const articleSchema = generateArticleSchema(staticPost, SITE_URL);
        const breadcrumbSchema = generateBreadcrumbSchema([
            { name: "Home", url: SITE_URL },
            { name: "Blog", url: `${SITE_URL}/blog` },
            { name: staticPost.title, url: `${SITE_URL}/blog/${slug}` }
        ]);

        const schemas = [articleSchema, breadcrumbSchema];
        if (staticPost.faqData && staticPost.faqData.length > 0) {
            schemas.push(generateFAQSchema(staticPost.faqData));
        }

        return (
            <>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
                />
                <BlogComponent post={staticPost} />
                <TalkNowStrip source={`blog_${slug}`} offer={stripOffer(slug)} />
                {stripOffer(slug) === 'crew' && <CrewBlogBar source={slug} />}
            </>
        );
    }

    if (staticPost?.content) {
        // Render static blog entries that use the shared dynamic article template.
        const articleSchema = generateArticleSchema(staticPost, SITE_URL);
        const breadcrumbSchema = generateBreadcrumbSchema([
            { name: "Home", url: SITE_URL },
            { name: "Blog", url: `${SITE_URL}/blog` },
            { name: staticPost.title, url: `${SITE_URL}/blog/${slug}` }
        ]);

        const schemas = [articleSchema, breadcrumbSchema];
        if (staticPost.faqData && staticPost.faqData.length > 0) {
            schemas.push(generateFAQSchema(staticPost.faqData));
        }

        return (
            <>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
                />
                <DynamicBlogContent post={withInlineCrew(staticPost, slug)} />
                <TalkNowStrip source={`blog_${slug}`} offer={stripOffer(slug)} />
                {stripOffer(slug) === 'crew' && <CrewBlogBar source={slug} />}
            </>
        );
    }

    // 2. Fall back to dynamic post from Supabase
    const dynamicPost = await getDynamicPost(slug);

    if (!dynamicPost) {
        notFound();
    }

    // Generate structured data for dynamic post
    const articleSchema = generateArticleSchema(dynamicPost, SITE_URL);
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: "Home", url: SITE_URL },
        { name: "Blog", url: `${SITE_URL}/blog` },
        { name: dynamicPost.title, url: `${SITE_URL}/blog/${slug}` }
    ]);

    const schemas = [articleSchema, breadcrumbSchema];
    if (dynamicPost.faqData && dynamicPost.faqData.length > 0) {
        schemas.push(generateFAQSchema(dynamicPost.faqData));
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
            />
            <DynamicBlogContent post={withInlineCrew(dynamicPost, slug)} />
            <TalkNowStrip source={`blog_${slug}`} offer={stripOffer(slug)} />
                {stripOffer(slug) === 'crew' && <CrewBlogBar source={slug} />}
        </>
    );
}
