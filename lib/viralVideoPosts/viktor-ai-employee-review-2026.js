// Source transcript: /home/achilles/learned/knowledge/learnings/sources/yt/20261203_FvAoPDtTQ1k.txt
// Pythia gate: PASS 84/100 (P-20261214-52)
import { yt } from './helpers';

const VIDEO_ID = 'FvAoPDtTQ1k';
const VIDEO_TITLE = 'Viktor Review: I Tested an AI Employee in My Business';
const VIDEO_URL = 'https://www.youtube.com/watch?v=' + VIDEO_ID;
const CREW_URL = 'https://crew.dooza.ai/?utm_source=dooza.ai&utm_medium=blog&utm_content=viktor-ai-employee-review-2026';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

const post = {
    id: 675,
    title: 'Viktor Review: Testing an AI Employee Inside Slack (2026)',
    seoTitle: 'Viktor AI Employee Review: Slack Test (2026)',
    seoDescription: '2026 review of Viktor, a Slack AI employee: 30-min updates cut to under 5 min, 10-min setup, scheduled jobs, and how it compares to Dooza Crew.',
    excerpt: 'Hands-on 2026 review of Viktor, a Slack-native AI employee: how it cuts a 30-minute weekly team update to under 5 minutes, channel-scoped permissions, scheduled Friday jobs, and where Dooza Crew fits.',
    author: 'Dooza Team',
    date: '2026-12-14',
    modifiedDate: '2026-12-14',
    readTime: '4 min read',
    readTimeMinutes: 4,
    category: 'AI Employees',
    tags: ['AI Employees', 'Viktor AI', 'Slack AI', 'AI Automation', 'Dooza Crew', 'Dooza Video'],
    image: '/blog/viktor-ai-employee-review-2026.jpg',
    imageAlt: 'Video thumbnail for Viktor Review: I Tested an AI Employee in My Business',
    slug: 'viktor-ai-employee-review-2026',
    video: {
        name: VIDEO_TITLE,
        description: 'Yoma James Kukor tests Viktor, a Slack-native AI employee, on weekly team updates, action-item spreadsheets, and recurring Friday scheduled jobs.',
        thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
        uploadDate: '2026-12-03',
    },
    tocData: [
        { id: 'short-answer', label: 'The short answer' },
        { id: 'setup-and-permissions', label: 'Setup & channel-scoped permissions' },
        { id: 'slack-vs-standalone', label: 'Viktor vs. standalone AI chat' },
        { id: 'tasks-tested', label: 'Real tasks tested in Slack' },
        { id: 'where-dooza-fits', label: 'Where Dooza Crew fits' },
        { id: 'faq', label: 'FAQ' },
    ],
    content: `<p>In a December 2026 hands-on walkthrough, entrepreneur Yoma James Kukor tested Viktor—an AI employee that lives inside Slack—on his own team's workflow. The headline result: a weekly team update that took 30 minutes by hand took Viktor under 5 minutes, initial setup took roughly 3 minutes (about 10 minutes total with tool permissions), and recurring Friday reports ran on a timer. Note that the video is sponsored by Viktor AI, which Kukor discloses upfront.</p>
${yt(VIDEO_ID, VIDEO_TITLE)}
<p class="text-sm text-slate-500">Video: &ldquo;${VIDEO_TITLE}&rdquo; by Yoma James Kukor on YouTube, published December 3, 2026 (sponsored by Viktor AI). ${a(VIDEO_URL, 'Watch on YouTube')}. Timings, setup steps, and task examples below are summarized from the video transcript.</p>

<h2 id="setup-and-permissions">Setup &amp; channel-scoped permissions</h2>
<p>Instead of living in a separate web app, Viktor operates directly inside Slack—you mention it in a channel or thread like any other teammate. In ${a(VIDEO_URL, 'the walkthrough')}, Kukor highlights three setup details:</p>
<ul>
<li><strong>3-minute initial setup:</strong> Adding Viktor from Slack chat and opening the admin panel took roughly 3 minutes on a live timer, and about 10 minutes total including connecting a tool and reviewing permissions.</li>
<li><strong>Channel-scoped visibility:</strong> Viktor only sees the Slack channels it is explicitly invited into, rather than having blanket access to an entire workspace.</li>
<li><strong>Explicit tool approvals:</strong> Connecting an external tool brings up a permission screen showing what Viktor can and cannot touch before you approve it.</li>
</ul>

<h2 id="slack-vs-standalone">Viktor vs. standalone ChatGPT or Claude</h2>
<p>A common question for any AI employee tool is why not just paste messages into ChatGPT or Claude. Kukor tested the same weekly-summary request both ways:</p>
<div class="overflow-x-auto my-6">
<table class="w-full text-sm border-collapse">
<thead>
<tr class="border-b border-slate-200 text-left">
<th class="py-2 pr-4">Workflow</th>
<th class="py-2 pr-4">Time (per video)</th>
<th class="py-2">How it works</th>
</tr>
</thead>
<tbody>
<tr class="border-b border-slate-100"><td class="py-2 pr-4 font-medium">Manual team update</td><td class="py-2 pr-4">30 minutes</td><td class="py-2">Read through Slack messages bit by bit and write the weekly summary by hand.</td></tr>
<tr class="border-b border-slate-100"><td class="py-2 pr-4 font-medium">Standalone AI chat</td><td class="py-2 pr-4">&lt;10 minutes</td><td class="py-2">Copy and paste last week's messages into a separate ChatGPT or Claude window first.</td></tr>
<tr class="border-b border-slate-100"><td class="py-2 pr-4 font-medium">Viktor in Slack</td><td class="py-2 pr-4">&lt;5 minutes</td><td class="py-2">Mention Viktor directly in the channel where the messages already live.</td></tr>
</tbody>
</table>
</div>

<h2 id="tasks-tested">Real tasks tested in Slack</h2>
<p>Kukor demonstrates three concrete admin jobs inside his live Slack workspace:</p>
<ol>
<li><strong>Weekly business summary:</strong> Mentioning Viktor to summarize the prior week's activity into concise bullet points without manual thread reading.</li>
<li><strong>Action-item spreadsheet:</strong> In the same thread, asking Viktor to turn open decisions into a structured spreadsheet with an owner and a due date for each item.</li>
<li><strong>Scheduled Friday jobs:</strong> Telling Viktor in plain English to run the report automatically every Friday, managed from the admin panel's scheduled jobs page.</li>
</ol>
<p><strong>Watch for:</strong> the walkthrough is sponsored by Viktor AI, focuses exclusively on Slack workflows, and does not cover ongoing monthly pricing (the video description only mentions a $100 promotional credit).</p>

<h2 id="where-dooza-fits">Where Dooza Crew fits for small businesses</h2>
<p>For a broader look at AI employee options, see our <a href="/blog/ai-employee-vs-virtual-assistant">AI employee vs. virtual assistant guide</a> and <a href="/blog/best-ai-tools-for-small-business">best AI tools for small business</a>.</p>
<p>If your team's work lives exclusively inside Slack, a Slack-native assistant can save hours on internal summaries. If you need AI employees that work across your whole business—handling phone calls, inbox drafts, research, and back-office tasks while asking your approval before clicking Send or Pay—${a(CREW_URL, 'Dooza Crew')} (our product) is <strong>free to try with no credit card required</strong>.</p>

<h2 id="faq">FAQ</h2>
<h3>How is Viktor different from using ChatGPT or Claude directly?</h3>
<p>Because Viktor lives inside Slack, it already has context from the channels you invite it into. In the video test, mentioning Viktor in-channel took under 5 minutes, whereas copying last week's messages into a standalone chat window took under 10 minutes and doing it manually took 30 minutes.</p>
<h3>Can Viktor read every channel in a Slack workspace?</h3>
<p>No. According to the walkthrough, Viktor only sees the specific Slack channels you invite it into, and external tool connections require approving a permission screen in the admin panel.</p>
<h3>How long does it take to set up Viktor in Slack?</h3>
<p>In Yoma James Kukor's timed test, initial setup from Slack chat and the admin panel took about 3 minutes, and full setup including connecting a tool took roughly 10 minutes.</p>`,
    faqData: [
        {
            question: 'How is Viktor different from using ChatGPT or Claude directly?',
            answer: 'Because Viktor lives inside Slack, it already has context from the channels you invite it into. In the video test, mentioning Viktor in-channel took under 5 minutes, whereas copying last week\'s messages into a standalone chat window took under 10 minutes and doing it manually took 30 minutes.',
        },
        {
            question: 'Can Viktor read every channel in a Slack workspace?',
            answer: 'No. According to the walkthrough, Viktor only sees the specific Slack channels you invite it into, and external tool connections require approving a permission screen in the admin panel.',
        },
        {
            question: 'How long does it take to set up Viktor in Slack?',
            answer: 'In Yoma James Kukor\'s timed test, initial setup from Slack chat and the admin panel took about 3 minutes, and full setup including connecting a tool took roughly 10 minutes.',
        },
    ],
};

export default post;
