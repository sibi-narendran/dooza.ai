// Draft 2026-11-23. Facts only from /home/trajan/content/explainer/midjourney-discord/sources.md + search_web.
// No quotes used.
import { yt } from './helpers';

const VIDEO_ID = '05aPL0FYYoQ';
const VIDEO_TITLE = '11 Employees. $200M/Year. No Website.';

const AIBW = 'https://www.aibusinessweekly.net/';
const OKARA = 'https://okara.ai/';
const LIBLLM = 'https://libraryofllm.com/';
const PGB = 'https://productgrowth.blog/';
const CREW = 'https://crew.dooza.ai/?utm_source=dooza.ai&utm_medium=blog&utm_content=midjourney-11-employees-200m-arr-discord';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

const post = {
    id: 643,
    title: 'How Midjourney Scaled to $200M ARR With 11 Employees and No Website',
    seoTitle: 'Midjourney: $200M ARR With 11 Staff & No Website',
    seoDescription: 'Midjourney bootstrapped with $0 VC, reached ~$200M ARR with ~11 core employees, and launched inside Discord using /imagine. The distribution lesson for small teams.',
    excerpt: 'Midjourney reached roughly $200M in annual recurring revenue with about 11 core employees, $0 in venture capital, and no standalone website at launch by building directly inside Discord.',
    author: 'Dooza Team',
    date: '2026-11-23',
    modifiedDate: '2026-11-23',
    readTime: '4 min read',
    readTimeMinutes: 4,
    category: 'AI News',
    tags: ['Midjourney', 'Discord', 'Bootstrapping', 'Distribution', 'Small Business', 'AI Agents', 'Dooza Video'],
    image: '/blog/midjourney-11-employees-200m-arr-discord.jpg',
    imageAlt: 'Small 11-person team operating an AI image engine inside a chat interface',
    slug: 'midjourney-11-employees-200m-arr-discord',
    video: {
        name: VIDEO_TITLE,
        description: 'How Midjourney scaled to roughly $200M ARR with about 11 core employees, $0 VC, and Discord /imagine distribution.',
        thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
        uploadDate: '2026-11-20',
    },
    tocData: [
        { id: 'short-answer', label: 'How Midjourney did it' },
        { id: 'why-discord', label: 'Why Discord instead of a website' },
        { id: 'small-business-lesson', label: 'What small teams can copy' },
        { id: 'where-dooza-fits', label: 'Where Dooza fits' },
        { id: 'faq', label: 'FAQ' },
    ],
    content: `<p>Midjourney reached roughly $200 million in annual recurring revenue with about 11 core employees, $0 in venture capital, and no standalone website at launch because it built directly inside Discord around the <code>/imagine</code> command (${a(AIBW, 'AI Business Weekly')}, ${a(LIBLLM, 'Library of LLM')}, ${a(PGB, 'Product Growth Blog')}). Instead of spending months building custom authentication, billing, and a web frontend from scratch, founder David Holz shipped a Discord bot where every public image generation doubled as a live product demo (${a(OKARA, 'Okara AI')}). The lesson for small businesses and AI teams: put your product where buyers already spend time before you overbuild infrastructure.</p>
<ul>
<li><strong>$0 VC raised:</strong> Bootstrapped and profitable from its early months (${a(OKARA, 'Okara AI')}, ${a(AIBW, 'AI Business Weekly')}).</li>
<li><strong>~11 core employees:</strong> Scaled to major revenue milestones with a tiny core team (${a(LIBLLM, 'Library of LLM')}).</li>
<li><strong>~$200M ARR:</strong> Reached roughly $200M annual recurring revenue (${a(AIBW, 'AI Business Weekly')}).</li>
<li><strong>Discord /imagine bot:</strong> Public channels turned every prompt and image into organic distribution (${a(OKARA, 'Okara AI')}).</li>
</ul>
${yt(VIDEO_ID, VIDEO_TITLE)}
<p class="text-sm text-slate-500">Video: “${VIDEO_TITLE}” by Dooza (@thedooza) on YouTube. <a href="https://www.youtube.com/shorts/${VIDEO_ID}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>.</p>

<h2 id="short-answer">How did Midjourney scale with 11 employees?</h2>
<p>Midjourney kept its core staff tiny—around 11 full-time people focused on research and engineering—and skipped building a standalone web app during its fastest growth phase (${a(LIBLLM, 'Library of LLM')}, ${a(PGB, 'Product Growth Blog')}). Charging for subscriptions early funded GPU compute without outside investors, while Discord handled user accounts, chat UI, and community moderation out of the box.</p>

<h2 id="why-discord">Why did Midjourney launch inside Discord instead of building a website?</h2>
<p>Launching inside Discord gave Midjourney three advantages on day one: zero-cost distribution inside an existing community, public-by-default channels where new users learned prompts by watching others, and instant word-of-mouth as generated images spread across X and Reddit (${a(OKARA, 'Okara AI')}, ${a(PGB, 'Product Growth Blog')}).</p>

<h2 id="small-business-lesson">What can small businesses copy without building an AI image model?</h2>
<p>Meet buyers where they already talk instead of forcing them into a new portal first. Whether your customers live in SMS, WhatsApp, email, or Slack, removing sign-up and interface friction lets a tiny team deliver faster and let results spread organically. See how we apply this to <a href="/sales">AI sales outreach</a> and <a href="/dispute">automated bill disputes</a>.</p>

<h2 id="where-dooza-fits">Where Dooza Crew fits</h2>
<p><a href="${CREW}">Dooza Crew</a> (our product) applies the same lean-team principle to business operations: a hosted team of AI agents that handle research, writing, outreach, and phone calls from a shared chat—free to use (install the app and start). Every agent has its own private browser and workspace, and asks you to Approve, Edit, or Reject before clicking Send or Pay.</p>

<h2 id="faq">Frequently Asked Questions</h2>
<p><strong>How many employees did Midjourney have at $200M ARR?</strong><br>Midjourney scaled to roughly $200M in annual recurring revenue with about 11 core full-time employees (${a(LIBLLM, 'Library of LLM')}, ${a(AIBW, 'AI Business Weekly')}).</p>
<p><strong>Did Midjourney raise venture capital?</strong><br>No. Midjourney was bootstrapped by David Holz with $0 in outside venture capital and funded growth through early paid subscriptions (${a(OKARA, 'Okara AI')}, ${a(AIBW, 'AI Business Weekly')}).</p>
<p><strong>Why did Midjourney launch on Discord first?</strong><br>Building as a Discord bot around the <code>/imagine</code> command avoided custom frontend and auth overhead while turning public channels into a built-in viral loop (${a(PGB, 'Product Growth Blog')}, ${a(OKARA, 'Okara AI')}).</p>`,
    faqData: [
        {
            question: 'How many employees did Midjourney have at $200M ARR?',
            answer: 'Midjourney scaled to roughly $200M in annual recurring revenue with about 11 core full-time employees.',
        },
        {
            question: 'Did Midjourney raise venture capital?',
            answer: 'No. Midjourney was bootstrapped by David Holz with $0 in outside venture capital and funded growth through early paid subscriptions.',
        },
        {
            question: 'Why did Midjourney launch on Discord first?',
            answer: 'Building as a Discord bot around the /imagine command avoided custom frontend and auth overhead while turning public channels into a built-in viral loop.',
        },
    ],
};

export default post;
