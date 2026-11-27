// Pythia 88/100 PASS (P-20261127-78).
// Facts: content/research/small-business-ai-adoption-66-percent-facts.md
import { yt } from './helpers';

const VIDEO_ID = 'swbLHAyGOD0';
const VIDEO_TITLE = 'AI BOOM: Small business AI use skyrockets';

const CHAMBER_URL = 'https://www.uschamber.com/technology/2026-empowering-small-business-report';
const OPENWORKS_URL = 'https://openai.com/openworks/';
const OPENWORKS_HELP_URL = 'https://help.openai.com/en/articles/20001724-how-to-apply-to-openworks-and-follow-up-on-your-application';
const CREW = 'https://crew.dooza.ai/?utm_source=dooza.ai&utm_medium=blog&utm_content=small-business-ai-adoption-66-percent-openai-openworks';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

const post = {
    id: 648,
    title: '66% of Small Businesses Now Use AI: What Changed and Where to Start',
    seoTitle: '66% of Small Businesses Use AI (2026 Report + OpenWorks)',
    seoDescription: 'Two-thirds of small businesses (66%) now use AI, nearly triple 2023 (23%), per the U.S. Chamber. Inside the numbers, OpenAI OpenWorks, and where to start.',
    excerpt: 'Two-thirds of U.S. small businesses (66%) now use AI—up 8 points from 2025 and nearly triple the 23% share in 2023, according to the U.S. Chamber of Commerce 2026 report.',
    author: 'Dooza Team',
    date: '2026-11-27',
    modifiedDate: '2026-11-27',
    readTime: '4 min read',
    readTimeMinutes: 4,
    category: 'AI News',
    tags: ['Small Business AI', 'OpenAI OpenWorks', 'US Chamber of Commerce', 'AI Adoption', 'AI Agents', 'Dooza Video'],
    image: '/blog/small-business-ai-adoption-66-percent-openai-openworks.jpg',
    imageAlt: 'Small business owner reviewing automated invoices and support tickets in a shop office',
    slug: 'small-business-ai-adoption-66-percent-openai-openworks',
    video: {
        name: VIDEO_TITLE,
        description: 'Fox Business segment with SBA Administrator Kelly Loeffler on small business AI adoption reaching 66% and OpenAI launching OpenWorks.',
        thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
        uploadDate: '2026-11-25',
    },
    tocData: [
        { id: 'short-answer', label: 'The 2026 adoption numbers' },
        { id: 'openai-openworks', label: 'What OpenAI OpenWorks is' },
        { id: 'where-to-start', label: 'Where small businesses start' },
        { id: 'where-dooza-fits', label: 'Where Dooza Crew fits' },
        { id: 'faq', label: 'FAQ' },
    ],
    content: `<p>Two-thirds of U.S. small businesses (<strong>66%</strong>) now use AI, up 8 percentage points from 2025 and nearly triple the <strong>23%</strong> adoption rate in 2023, according to the ${a(CHAMBER_URL, 'U.S. Chamber of Commerce 2026 Empowering Small Business Report')}. On November 25, 2026, ${a('https://www.youtube.com/watch?v=' + VIDEO_ID, 'Fox Business')} highlighted that surge alongside OpenAI's new ${a(OPENWORKS_URL, 'OpenWorks')} program, which pays local experts up to $8,000 a month to give small businesses free, hands-on AI help.</p>
<ul>
<li><strong>66% adoption in 2026:</strong> Up from 23% in 2023 and +8 points over 2025 (${a(CHAMBER_URL, 'U.S. Chamber of Commerce')}).</li>
<li><strong>OpenAI OpenWorks:</strong> Offers free hands-on AI training to small businesses while paying selected local partners a monthly stipend of up to $8,000 (${a(OPENWORKS_HELP_URL, 'OpenAI Help Center')}).</li>
<li><strong>Growth and hiring:</strong> SBA Administrator Kelly Loeffler told Fox Business that small businesses using AI are growing faster and hiring faster, helping offset their #1 constraint—access to a skilled workforce.</li>
</ul>
${yt(VIDEO_ID, VIDEO_TITLE)}
<p class="text-sm text-slate-500">Video: “${VIDEO_TITLE}” by Fox Business on YouTube, published November 25, 2026. <a href="https://www.youtube.com/watch?v=${VIDEO_ID}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>.</p>

<h2 id="short-answer">How fast has small business AI adoption grown?</h2>
<p>According to the ${a(CHAMBER_URL, 'U.S. Chamber of Commerce')}, small business AI usage rose from 23% in 2023 to 66% in 2026—nearly tripling in three years. In the Fox Business interview, SBA Administrator Kelly Loeffler noted that owners across farming, manufacturing, and retail treat AI as a force multiplier rather than a replacement for staff.</p>

<h2 id="openai-openworks">What is OpenAI's OpenWorks program?</h2>
<p>${a(OPENWORKS_URL, 'OpenWorks')} connects small business owners with local AI experts for free, hands-on implementation help. Per the ${a(OPENWORKS_HELP_URL, 'OpenAI Help Center')}, selected local partners receive a stipend of up to $8,000 per month to teach owners how to apply AI to daily operations without consulting fees.</p>

<h2 id="where-to-start">Where should a small business start with AI?</h2>
<p>In the Fox Business segment, Loeffler pointed to manual inputs for support tickets, invoicing, and payroll as immediate starting points, while the host summed up the practical rule: find the task you hate most and always put off until last, and test whether an AI agent can handle it for you. You can see how that applies to <a href="/sales">AI sales follow-up</a>, <a href="/ai-answering-service-for-small-business">after-hours phone answering</a>, and <a href="/dispute">bill disputes</a>.</p>

<h2 id="where-dooza-fits">Where Dooza Crew fits</h2>
<p><a href="${CREW}">Dooza Crew</a> (our product) gives small businesses a hosted team of AI agents that handle research, writing, outreach, and phone calls from one shared chat—free to use (install the app and start, no card needed). Each agent works in its own browser and workspace and asks you to Approve, Edit, or Reject before clicking Send or Pay.</p>

<h2 id="faq">Frequently Asked Questions</h2>
<p><strong>What percentage of small businesses use AI in 2026?</strong><br>66% of U.S. small businesses now use AI, up 8 percentage points from 2025 and nearly triple the 23% recorded in 2023, per the U.S. Chamber of Commerce.</p>
<p><strong>What is OpenAI OpenWorks?</strong><br>OpenWorks is an OpenAI program that provides small businesses with free, hands-on AI help from local partners who receive up to $8,000 per month in stipends.</p>`,
    faqData: [
        {
            question: 'What percentage of small businesses use AI in 2026?',
            answer: '66% of U.S. small businesses now use AI, up 8 percentage points from 2025 and nearly triple the 23% recorded in 2023, per the U.S. Chamber of Commerce.',
        },
        {
            question: 'What is OpenAI OpenWorks?',
            answer: 'OpenWorks is an OpenAI program that provides small businesses with free, hands-on AI help from local partners who receive up to $8,000 per month in stipends.',
        },
    ],
};

export default post;
