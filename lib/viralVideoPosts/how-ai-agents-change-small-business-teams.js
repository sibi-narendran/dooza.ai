// Pythia 87/100 PASS (P-20261128-24).
// Source transcript: /home/achilles/learned/knowledge/learnings/sources/yt/20261126_8m1RuK_TTMM.txt
import { yt } from './helpers';

const VIDEO_ID = '8m1RuK_TTMM';
const VIDEO_TITLE = 'How AI Agents Change Your Team: A Model for Small Business';
const VIDEO_URL = 'https://www.youtube.com/watch?v=' + VIDEO_ID;
const CREW = 'https://crew.dooza.ai/?utm_source=dooza.ai&utm_medium=blog&utm_content=how-ai-agents-change-small-business-teams';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

const post = {
    id: 649,
    title: 'How AI Agents Change Small Business Teams: The Agentic Org Model',
    seoTitle: 'How AI Agents Change Small Business Teams (2026 Model)',
    seoDescription: 'AI agents do not replace every person on a small business team. See the Agentic Org chart: Agent Operators, Coordinators, Builders, and where Dooza Crew fits.',
    excerpt: 'Instead of firing everyone or adding another chatbot, small businesses are shifting staff into three roles around AI agents: Agent Operators, Agent Coordinators, and Process Builders.',
    author: 'Dooza Team',
    date: '2026-11-28',
    modifiedDate: '2026-11-28',
    readTime: '4 min read',
    readTimeMinutes: 4,
    category: 'AI Agents',
    tags: ['AI Agents', 'Small Business', 'Agentic Org', 'Dooza Crew', 'Dooza Video'],
    image: '/blog/how-ai-agents-change-small-business-teams.jpg',
    imageAlt: 'Small business team lead reviewing and approving tasks from multiple AI agents on one screen',
    slug: 'how-ai-agents-change-small-business-teams',
    video: {
        name: VIDEO_TITLE,
        description: 'itGenius Biz Tech Experts breaks down the Agentic Org model for small businesses, showing how staff shift from doing repetitive tasks to operating, coordinating, and building AI agent workflows.',
        thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
        uploadDate: '2026-11-27',
    },
    tocData: [
        { id: 'short-answer', label: 'The short answer' },
        { id: 'three-roles', label: 'The 3 human roles around AI agents' },
        { id: 'approval-loop', label: 'Why approval still matters' },
        { id: 'where-dooza-fits', label: 'Where Dooza Crew fits' },
        { id: 'faq', label: 'FAQ' },
    ],
    content: `<p>AI agents change a small business team by taking over the repetitive computer work—reading emails, researching customers, drafting replies, and pulling analytics—while humans move into three roles: <strong>Agent Operators</strong> (who approve agent work), <strong>Agent Coordinators</strong> (who maintain SOPs and QA), and <strong>Process Builders</strong> (who design new systems). Platforms like <a href="${CREW}">Dooza Crew</a> put this model into practice by giving each team a hosted crew of AI agents that ask for approval before clicking Send or Pay.</p>
<ul>
<li><strong>Traditional org:</strong> Leaders set strategy, middle managers coordinate staff, and doers handle daily computer tasks.</li>
<li><strong>Agentic org:</strong> AI agents handle the first-pass doing work, while subject-matter experts act as operators who review and approve outputs (${a(VIDEO_URL, 'itGenius')}).</li>
<li><strong>Human relationship roles stay human:</strong> Account reviews and customer relationships remain led by people, not bots.</li>
</ul>
${yt(VIDEO_ID, VIDEO_TITLE)}
<p class="text-sm text-slate-500">Video: “${VIDEO_TITLE}” by itGenius on YouTube, published November 27, 2026. <a href="${VIDEO_URL}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>.</p>

<h2 id="short-answer">Do AI agents replace an entire small business team?</h2>
<p>No. In the ${a(VIDEO_URL, 'itGenius Agentic Org breakdown')}, the idea of one founder running a company purely with unsupervised agents breaks down quickly for real service and knowledge businesses. Instead, businesses shrink the layer of pure "people coordination" and move skilled staff into overseeing fleets of specialized agents.</p>

<h2 id="three-roles">What are the 3 human roles in an Agentic Org?</h2>
<ul>
<li><strong>Agent Operators:</strong> Subject-matter experts who do not need to code or build agents from scratch. One marketing operator, for example, can oversee 5 to 10 defined agents—writing blog posts, pulling Google Analytics insights, and drafting newsletters—and simply click yes or no on what each agent proposes.</li>
<li><strong>Agent Coordinators:</strong> Team leads who document standard operating procedures (SOPs), check quality trends, and update agent instructions when an output misses the mark (such as fixing formatting or missing checks).</li>
<li><strong>Process Builders:</strong> Senior leaders or system-minded owners who build new dashboards, automations, and business lines in-house instead of outsourcing every technical spec to an external consultancy.</li>
</ul>
<p>Alongside those three roles, high-trust <strong>relationship management</strong> stays human—customers calling about an account review still expect to talk to a real person.</p>

<h2 id="approval-loop">Why does human approval sit at the center?</h2>
<p>As the video explains, modern agents do "thinking work," not just rigid scripts: an agent reads an incoming email, checks your systems, drafts a response, and brings it to a human operator to approve before sending. That approval step keeps domain experts in control of quality and customer trust while letting agents do the heavy lifting.</p>

<h2 id="where-dooza-fits">Where Dooza Crew fits</h2>
<p><a href="${CREW}">Dooza Crew</a> (our product) is built around this exact operator model—free to use (install the app and start, no card needed). You get a hosted team of AI agents that handle research, writing, <a href="/sales">sales follow-up</a>, and <a href="/ai-answering-service-for-small-business">phone calls</a> in their own browser and workspace, and every agent asks you to <strong>Approve, Edit, or Reject</strong> before clicking Send or Pay.</p>

<h2 id="faq">Frequently Asked Questions</h2>
<p><strong>What is an Agent Operator in a small business?</strong><br>An Agent Operator is a subject-matter expert who oversees a group of AI agents—such as writing, analytics, or email agents—and approves or rejects their work before it reaches customers.</p>
<p><strong>What is the difference between an Agent Operator and an Agent Coordinator?</strong><br>An Agent Operator reviews and approves day-to-day agent outputs, while an Agent Coordinator maintains SOPs, checks quality across runs, and updates agent instructions when results fall short.</p>`,
    faqData: [
        {
            question: 'What is an Agent Operator in a small business?',
            answer: 'An Agent Operator is a subject-matter expert who oversees a group of AI agents—such as writing, analytics, or email agents—and approves or rejects their work before it reaches customers.',
        },
        {
            question: 'What is the difference between an Agent Operator and an Agent Coordinator?',
            answer: 'An Agent Operator reviews and approves day-to-day agent outputs, while an Agent Coordinator maintains SOPs, checks quality across runs, and updates agent instructions when results fall short.',
        },
    ],
};

export default post;
