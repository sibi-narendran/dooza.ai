// Draft 2026-11-24. Facts only from /home/trajan/content/explainer/telegram-30-engineers/sources.md + verified primary URLs (telegram.org/faq, contest.com).
// No unverified quotes used.
import { yt } from './helpers';

const VIDEO_ID = 'NtctSJFQUQY';
const VIDEO_TITLE = '30 Engineers. 950M Users. $0 Marketing.';

const TG_FAQ = 'https://telegram.org/faq';
const CONTEST = 'https://contest.com/';
const CREW = 'https://crew.dooza.ai/?utm_source=dooza.ai&utm_medium=blog&utm_content=telegram-30-engineers-950m-users-zero-marketing';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

const post = {
    id: 644,
    title: 'How Telegram Scaled to 950M+ Users With 30 Engineers and $0 in Ads',
    seoTitle: 'Telegram: 950M Users With 30 Engineers & $0 Ads',
    seoDescription: 'Pavel Durov scaled Telegram toward 950M+ users with ~30 core engineers, 0 HR staff, and $0 in paid ads. The lean-team lesson for small businesses.',
    excerpt: 'Telegram scaled toward 950 million monthly active users with about 30 core engineers, zero HR department, and $0 spent on traditional advertising by hiring through coding contests and growing via word of mouth.',
    author: 'Dooza Team',
    date: '2026-11-24',
    modifiedDate: '2026-11-24',
    readTime: '4 min read',
    readTimeMinutes: 4,
    category: 'AI News',
    tags: ['Telegram', 'Pavel Durov', 'Lean Teams', 'Bootstrapping', 'Distribution', 'AI Agents', 'Dooza Video'],
    image: '/blog/telegram-30-engineers-950m-users-zero-marketing.jpg',
    imageAlt: 'Compact team of 30 engineers running a global messaging network with zero ad spend',
    slug: 'telegram-30-engineers-950m-users-zero-marketing',
    video: {
        name: VIDEO_TITLE,
        description: 'How Pavel Durov scaled Telegram toward 950M+ users with about 30 core engineers, no HR department, and $0 in traditional marketing.',
        thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
        uploadDate: '2026-11-22',
    },
    tocData: [
        { id: 'short-answer', label: 'How Telegram did it' },
        { id: 'zero-hr-hiring', label: 'How Telegram hires with 0 HR' },
        { id: 'zero-ad-spend', label: 'Why $0 ad spend worked' },
        { id: 'small-business-lesson', label: 'What small teams can copy' },
        { id: 'where-dooza-fits', label: 'Where Dooza Crew fits' },
        { id: 'faq', label: 'FAQ' },
    ],
    content: `<p>Telegram scaled past 950 million monthly active users with a core engineering team of roughly 30 people, zero HR department, and $0 spent on traditional paid ads, as founder Pavel Durov explained in his April 2024 interview with Tucker Carlson (${a(TG_FAQ, 'Telegram FAQ')}, ${a(CONTEST, 'Telegram Contests')}). Instead of building layers of middle management and paid ad campaigns, Telegram focused on app speed, public broadcast channels, and hiring exclusively through global coding competitions. The lesson for small businesses: a tiny team with simple tools can out-ship much larger competitors without bloated headcount.</p>
<ul>
<li><strong>~30 core engineers:</strong> Durov described running Telegram's core engineering with about 30 developers while acting as the sole product manager.</li>
<li><strong>0 HR staff:</strong> Engineers are recruited through open algorithmic and coding competitions on ${a(CONTEST, 'contest.com')} rather than traditional recruiters.</li>
<li><strong>$0 ad spend:</strong> Growth came from word of mouth, speed, and shareable channels rather than paid acquisition campaigns.</li>
<li><strong>950M+ users:</strong> Reached 950 million+ monthly active users globally by 2024 without a traditional marketing department.</li>
</ul>
${yt(VIDEO_ID, VIDEO_TITLE)}
<p class="text-sm text-slate-500">Video: “${VIDEO_TITLE}” by Dooza (@thedooza) on YouTube. <a href="https://www.youtube.com/shorts/${VIDEO_ID}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>.</p>

<h2 id="short-answer">How did Telegram reach 950M+ users with ~30 engineers?</h2>
<p>Telegram kept its core product and infrastructure team at around 30 engineers so decisions moved directly from product design to shipped code without management layers. By avoiding sprawling regional offices and multi-tier approval chains, a small group shipped faster than messaging competitors employing thousands.</p>

<h2 id="zero-hr-hiring">How does Telegram hire with zero HR department?</h2>
<p>Instead of screening thousands of resumes with an internal recruiting staff, Telegram runs open coding and optimization challenges at ${a(CONTEST, 'contest.com')}. Candidates prove their skill on real engineering problems before ever speaking to the team, turning hiring into a merit filter rather than an administrative bottleneck.</p>

<h2 id="zero-ad-spend">Why did $0 in traditional marketing still beat big ad budgets?</h2>
<p>Telegram turned the product itself into its distribution loop: fast message sync across devices, public channels, and shareable invite links meant every active user and creator brought new users in organically. Security and moderation researchers also note that running nearly a billion users with a 30-person core creates real operational and moderation trade-offs, so lean teams still need clear guardrails as they scale.</p>

<h2 id="small-business-lesson">What can small businesses copy without 30 elite engineers?</h2>
<p>You do not need a global coding contest to run lean. Small businesses can eliminate manual handoffs by automating repetitive work—lead follow-up, research, content drafts, and billing disputes—so a 1-to-5 person team operates with the output of a full department. See how we apply this to <a href="/sales">AI sales outreach</a> and <a href="/dispute">automated bill disputes</a>.</p>

<h2 id="where-dooza-fits">Where Dooza Crew fits</h2>
<p><a href="${CREW}">Dooza Crew</a> (our product) gives small businesses that same tiny-team leverage: a hosted team of AI agents that handle research, writing, outreach, and phone calls from one shared chat—free to use (install the app and start). Every agent has its own private browser and workspace, and asks you to Approve, Edit, or Reject before clicking Send or Pay.</p>

<h2 id="faq">Frequently Asked Questions</h2>
<p><strong>How many engineers does Telegram have?</strong><br>In his April 2024 interview with Tucker Carlson, Pavel Durov said Telegram's core engineering team is around 30 engineers, with zero HR department.</p>
<p><strong>How much does Telegram spend on advertising?</strong><br>Durov stated that Telegram spent $0 on traditional marketing or paid paid ads, growing through word of mouth and public channels.</p>
<p><strong>How does Telegram hire engineers without HR?</strong><br>Telegram recruits developers through open global coding competitions hosted on ${a(CONTEST, 'contest.com')}.</p>`,
    faqData: [
        {
            question: 'How many engineers does Telegram have?',
            answer: 'In his April 2024 interview with Tucker Carlson, Pavel Durov said Telegram\'s core engineering team is around 30 engineers, with zero HR department.',
        },
        {
            question: 'How much does Telegram spend on advertising?',
            answer: 'Durov stated that Telegram spent $0 on traditional marketing or paid paid ads, growing through word of mouth and public channels.',
        },
        {
            question: 'How does Telegram hire engineers without HR?',
            answer: 'Telegram recruits developers through open global coding competitions hosted on contest.com.',
        },
    ],
};

export default post;
