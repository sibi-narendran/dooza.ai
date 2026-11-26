// Facts: content/research/cursor-100m-arr-facts.md
// Pythia 88/100 PASS (P-20261126-11).
import { yt } from './helpers';

const VIDEO_ID = 'ogENy_lAu54';
const VIDEO_TITLE = '$1M to $100M ARR in 12 Months. $0 Ads.';

const SACRA_URL = 'https://sacra.com/research/cursor-at-100m-arr/';
const TC_URL = 'https://techcrunch.com/2024/12/19/in-just-4-months-ai-coding-assistant-cursor-raised-another-100m-at-a-2-5b-valuation-led-by-thrive-sources-say/';
const CREW = 'https://crew.dooza.ai/?utm_source=dooza.ai&utm_medium=blog&utm_content=cursor-1m-to-100m-arr-zero-ads';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

const post = {
    id: 647,
    title: 'How Cursor Hit $100M ARR in 12 Months With $0 Ad Spend',
    seoTitle: 'Cursor: $1M to $100M ARR in 12 Months ($0 Ads)',
    seoDescription: "Anysphere's Cursor grew from $1M to $100M ARR in ~12 months (9,900% YoY per Sacra) with virtually $0 traditional ad spend. How developer word-of-mouth worked.",
    excerpt: "Anysphere's Cursor grew from $1 million to $100 million in annual recurring revenue in roughly 12 months—a 9,900% year-over-year jump per Sacra—with virtually $0 in traditional marketing spend.",
    author: 'Dooza Team',
    date: '2026-11-26',
    modifiedDate: '2026-11-26',
    readTime: '4 min read',
    readTimeMinutes: 4,
    category: 'AI News',
    tags: ['Cursor', 'Anysphere', 'Product-Led Growth', 'Zero Ad Spend', 'AI Agents', 'Dooza Video'],
    image: '/blog/cursor-1m-to-100m-arr-zero-ads.jpg',
    imageAlt: 'Video thumbnail for Cursor growing from $1M to $100M ARR in 12 months with $0 ad spend',
    slug: 'cursor-1m-to-100m-arr-zero-ads',
    video: {
        name: VIDEO_TITLE,
        description: 'How Anysphere grew Cursor from $1M to $100M ARR in roughly 12 months with virtually $0 traditional ad spend through developer word-of-mouth.',
        thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
        uploadDate: '2026-11-24',
    },
    tocData: [
        { id: 'short-answer', label: 'How Cursor did it' },
        { id: 'vscode-fork', label: 'Why forking VS Code worked' },
        { id: 'small-business-lesson', label: 'What small businesses can copy' },
        { id: 'where-dooza-fits', label: 'Where Dooza Crew fits' },
        { id: 'faq', label: 'FAQ' },
    ],
    content: `<p>Cursor (built by Anysphere) grew from $1 million to $100 million in annual recurring revenue (ARR) in roughly 12 months—a 9,900% year-over-year jump according to ${a(SACRA_URL, 'Sacra')}—with virtually $0 in traditional marketing or ad spend. Founded in 2022 by four MIT graduates (including Michael Truell), Anysphere forked VS Code into an AI-native code editor that edits multi-file codebases rather than autocompleting single lines, raising $100M at a $2.6B post-money valuation in December 2024 (${a(TC_URL, 'TechCrunch')}). The takeaway for small businesses: a product that finishes real multi-step work spreads by word-of-mouth faster than paid ads.</p>
<ul>
<li><strong>$1M to $100M ARR in ~12 months:</strong> Fastest SaaS scale-up tracked by ${a(SACRA_URL, 'Sacra')} (9,900% YoY).</li>
<li><strong>Virtually $0 traditional ad spend:</strong> Growth came from developers showing peers the editor finishing real features, not outbound SDR floors or paid search.</li>
<li><strong>Forked VS Code in 2022:</strong> Built by four MIT graduates around codebase-wide AI editing so developers kept their existing extensions and keybindings.</li>
</ul>
${yt(VIDEO_ID, VIDEO_TITLE)}
<p class="text-sm text-slate-500">Video: “${VIDEO_TITLE}” by Dooza (@thedooza) on YouTube. <a href="https://www.youtube.com/shorts/${VIDEO_ID}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>.</p>

<h2 id="short-answer">How did Cursor reach $100M ARR without traditional ads?</h2>
<p>Developers already lived inside VS Code. By forking VS Code instead of asking engineers to abandon their workflow, Cursor removed switching friction—then delivered multi-file edits and tab-predict that users shared organically in engineering teams and social feeds.</p>

<h2 id="vscode-fork">Why did forking VS Code beat building a separate chat box?</h2>
<p>A standalone chat window forces users to copy-paste context back and forth. Embedding AI directly into the editor where files, terminals, and diffs already live let Cursor complete entire multi-file tasks inside the user's daily workspace.</p>

<h2 id="small-business-lesson">What can small businesses copy from Cursor's zero-ad growth?</h2>
<p>You do not need to build a developer tool to use product-led leverage. Any small service or ops team can put a working, zero-friction tool or immediate deliverable in a buyer's hands before asking for a dollar—such as free calculators, instant audit tools, or self-serve trials. See how we apply this to <a href="/sales">AI sales outreach</a> and <a href="/dispute">automated bill disputes</a>.</p>

<h2 id="where-dooza-fits">Where Dooza Crew fits</h2>
<p><a href="${CREW}">Dooza Crew</a> (our product) brings that same multi-step workflow leverage to small-business operations: a hosted team of AI agents that handle research, writing, outreach, and phone calls from one shared chat—free to use (install the app and start). Every agent has its own private browser and workspace, and asks you to Approve, Edit, or Reject before clicking Send or Pay.</p>

<h2 id="faq">Frequently Asked Questions</h2>
<p><strong>How fast did Cursor reach $100M ARR?</strong><br>Roughly 12 months from $1M ARR to $100M ARR (9,900% YoY, per Sacra).</p>
<p><strong>Who founded Cursor?</strong><br>Four MIT graduates (including Michael Truell) founded Anysphere in 2022.</p>`,
    faqData: [
        {
            question: 'How fast did Cursor reach $100M ARR?',
            answer: 'Roughly 12 months from $1M ARR to $100M ARR (9,900% YoY, per Sacra).',
        },
        {
            question: 'Who founded Cursor?',
            answer: 'Four MIT graduates (including Michael Truell) founded Anysphere in 2022.',
        },
    ],
};

export default post;
