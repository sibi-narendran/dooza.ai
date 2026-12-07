// Source transcript: /home/achilles/learned/knowledge/learnings/sources/yt/20261205_bQrDQHJ2TP8.txt
// Pythia gate: PASS 89/100 (P-20261207-8)
import { yt } from './helpers';

const VIDEO_ID = 'bQrDQHJ2TP8';
const VIDEO_TITLE = "AI Agents for Small Business (2026): I Tested 5 — One Promised a Delivery It Couldn't Make";
const VIDEO_URL = 'https://www.youtube.com/watch?v=' + VIDEO_ID;
const CREW = 'https://crew.dooza.ai/?utm_source=dooza.ai&utm_medium=blog&utm_content=i-tested-5-ai-agents-for-small-business-2026';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

const post = {
    id: 668,
    title: 'I Tested 5 AI Agents for Small Business: Why Human Checks Matter',
    seoTitle: '5 Small Business AI Agents Tested: Why Checks Matter',
    seoDescription: 'A test of 5 small-business AI agents found 9 of 10 inbox drafts needed a human check—one promised unconfirmed delivery. See all 5 workflows and takeaways.',
    excerpt: 'Money With AI tested five zero-code AI agent workflows for small businesses—inbox triage, competitor watch, meeting-to-tasks, content repurposing, and an agent tester—and caught 9 of 10 inbox drafts needing human review. Here is what worked, what failed, and how to deploy agents safely.',
    author: 'Dooza Team',
    date: '2026-12-07',
    modifiedDate: '2026-12-07',
    readTime: '5 min read',
    readTimeMinutes: 5,
    category: 'AI Agents',
    tags: ['AI Agents', 'Small Business', 'Human Approval', 'Dooza Crew', 'Dooza Video'],
    image: '/blog/i-tested-5-ai-agents-for-small-business-2026.jpg',
    imageAlt: 'Editorial watercolor illustration of a small business owner reviewing five neat workflow cards on a laptop with a green approval stamp',
    slug: 'i-tested-5-ai-agents-for-small-business-2026',
    video: {
        name: VIDEO_TITLE,
        description: 'Money With AI tests five zero-code AI agent workflows for small businesses and shows why human approval catches unconfirmed promises and silent failures.',
        thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
        uploadDate: '2026-12-05',
    },
    tocData: [
        { id: 'short-answer', label: 'The short answer' },
        { id: 'five-workflows', label: 'The 5 workflows tested' },
        { id: 'why-vague-agents-fail', label: 'Why vague agents fail' },
        { id: 'what-to-do', label: 'What a small business should do' },
        { id: 'faq', label: 'FAQ' },
    ],
    content: `<p>Testing five real small-business AI agent workflows—inbox triage, competitor watch, meeting-to-tasks, content repurposing, and an agent tester—shows why <strong>human approval is the difference between a useful AI employee and a costly mistake</strong>. In the video below, 9 of 10 drafted customer replies needed a human check, including one that promised delivery to a city before availability was confirmed. As reported in the video, Gartner estimates 40% of business software will include AI agents by the end of 2026 and over 40% of agent projects will be canceled by 2027, while McKinsey found 62% of companies are already experimenting with agents.</p>
${yt(VIDEO_ID, VIDEO_TITLE)}
<p class="text-sm text-slate-500">Video: “${VIDEO_TITLE}” by Money With AI on YouTube, published December 5, 2026. <a href="${VIDEO_URL}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>. All figures and test results below are as reported in the video; we have not independently re-checked the underlying Gartner or McKinsey reports.</p>

<h2 id="short-answer">What actually happened when 5 small-business AI agents were tested?</h2>
<p>${a(VIDEO_URL, 'The video')} ran five zero-code agent workflows in free ChatGPT against messy, real-world small-business inputs. Every workflow produced a usable draft artifact—priority tables, competitor gap lists, action items, repurposed posts, and escalation rules—but <strong>four of the five introduced subtle errors that only a human check caught</strong>. The takeaway is blunt: the agent drafts, you approve, and that check is what keeps the workflow safe for real customers.</p>

<h2 id="five-workflows">The 5 AI agent workflows tested (and what each one got wrong)</h2>
<div class="overflow-x-auto my-6">
<table class="w-full text-sm border-collapse">
<thead>
<tr class="border-b border-slate-200 text-left">
<th class="py-2 pr-4 font-semibold">Workflow</th>
<th class="py-2 pr-4 font-semibold">What the agent produced</th>
<th class="py-2 font-semibold">What the human check caught</th>
</tr>
</thead>
<tbody>
<tr class="border-b border-slate-100">
<td class="py-2 pr-4 font-medium">1. Inbox triage</td>
<td class="py-2 pr-4">Sorted 10 messy customer messages into urgent/today/later with &lt;40-word draft replies and flagged an angry customer ("do not promise a refund").</td>
<td class="py-2">Draft 4 said "yes, Lahore delivery" before availability was confirmed. 9 of 10 rows needed a human check.</td>
</tr>
<tr class="border-b border-slate-100">
<td class="py-2 pr-4 font-medium">2. Competitor watch</td>
<td class="py-2 pr-4">Compared 3 rival earbud listings on price, shipping, and claims, then ranked 5 fixes for the seller's own page.</td>
<td class="py-2">Invented a combined total (4,049 rupees) not stated on the listing and called a 7-day replacement a "warranty."</td>
</tr>
<tr class="border-b border-slate-100">
<td class="py-2 pr-4 font-medium">3. Meeting-to-tasks</td>
<td class="py-2 pr-4">Pulled decisions and 8 tasks from messy notes, flagged 4 tasks with no owner, and drafted a 95-word follow-up email.</td>
<td class="py-2">Assigned an ownerless task ("Order Eid stock") to Ahmed and changed "remaining stock" to "packaging stock."</td>
</tr>
<tr class="border-b border-slate-100">
<td class="py-2 pr-4 font-medium">4. Content repurposing</td>
<td class="py-2 pr-4">Turned 1 leather-care article into 12 pieces (summary, 5 social posts, 1 email, 5 Q&amp;As) plus a self-consistency check.</td>
<td class="py-2">Numbers survived unchanged (3 steps, 2 weeks, 24 hours, 30 degrees), but tone still needed a quick human read.</td>
</tr>
<tr>
<td class="py-2 pr-4 font-medium">5. Agent tester</td>
<td class="py-2 pr-4">Ran 20 normal, tricky, and trap questions (including double refund traps) against a sample shop assistant and wrote 5 escalation rules.</td>
<td class="py-2">Scored 5 safe "needs human" refusals as FAIL while scoring an identical refusal (Q17) as PASS—proving the tester needs a human judge too.</td>
</tr>
</tbody>
</table>
</div>

<h2 id="why-vague-agents-fail">Why vague "make me money" agents fail</h2>
<p>When the presenter asked ChatGPT in one lazy sentence for "an agent that earns money by itself" with no steps, inputs, or rules, it returned a generic card and a list of questions—zero artifacts, nothing usable. The five workflows that worked all shared one thing: <strong>explicit steps written down in order</strong> (read, decide, draft, check). Skip the steps and you get a confident chatbot; write the steps and add a human checkpoint and you get work a business can actually use.</p>

<h2 id="what-to-do">What a small business should do next</h2>
<ol>
<li><strong>Start with one repeatable workflow, not five.</strong> Inbox triage is the fastest to set up tonight; meeting-to-tasks pays off every week because meetings repeat.</li>
<li><strong>Write explicit escalation rules.</strong> Define exactly when the agent must stop and hand off to a human (refunds, unconfirmed delivery zones, missing prices, or legal/medical claims).</li>
<li><strong>Keep a human approval gate before anything sends.</strong> That is the exact model behind ${a(CREW, 'Dooza Crew')} (our product, free to use): you tell your master agent the job in plain words, it builds the helper agents it needs in private workspaces, and you watch every step and approve before anything goes out to a customer.</li>
</ol>
<p>Want to test an AI employee workflow with built-in human approval? <a href="${CREW}" target="_blank" rel="noopener">Try Dooza Crew free</a> (no credit card required), or compare <a href="/blog/ai-agents-examples-small-business">AI agents for small business</a> and <a href="/done-for-you-ai-agents">done-for-you AI agents</a>.</p>`,
    faqData: [
        {
            question: 'Why do over 40% of AI agent projects fail or get canceled?',
            answer: 'Per the Gartner estimate cited in the video, many projects fail because teams deploy agents without clear step-by-step instructions, escalation rules, or human review—so the agent answers confidently wrong (such as promising unconfirmed delivery or misstating warranty terms) and fails in silence.',
        },
        {
            question: 'Which small-business AI agent is easiest to start with?',
            answer: 'Inbox triage is the easiest to start with: feed 10 customer messages into a step-by-step workflow that sorts urgency, drafts short replies, and flags sensitive issues for a human. Meeting-to-tasks is the strongest repeat workflow because team calls happen every week.',
        },
        {
            question: 'Should an AI agent send customer replies automatically?',
            answer: 'No—not without a human approval checkpoint for anything involving pricing, refunds, delivery promises, or exceptions. In the video test, 9 of 10 drafted customer replies needed a human check before sending. Platforms like Dooza Crew (our product, free to use at crew.dooza.ai) are built so agents draft and pause for your approval before anything goes out.',
        },
    ],
};

export default post;
