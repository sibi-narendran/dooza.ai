// Facts: content/drafts/video-answers/ai-agents-explained-what-they-do-for-your-business-facts.md (YouTube 1r2jewbE7r0 transcript & oEmbed read 2026-12-03).
const CREW = 'https://crew.dooza.ai/?utm_source=dooza&utm_medium=blog&utm_content=ai-agents-explained-what-they-do-for-your-business';
const YT = 'https://www.youtube.com/watch?v=1r2jewbE7r0';

export default {
    id: 613,
    title: 'AI Agents Explained: What They Actually Do for Your Business',
    seoTitle: 'AI Agents Explained: What They Do for Your Business',
    seoDescription: 'How AI agents differ from chatbots and basic automation, the 4-step loop they run, and 3 tests to pick a small business AI agent platform.',
    excerpt: 'Chatbots answer prompts and automations follow rigid rules—AI agents plan, use tools, and act toward a goal with your approval. Here is how they work for small businesses.',
    author: 'Dooza Team',
    date: '2026-12-03',
    modifiedDate: '2026-12-03',
    readTime: '5 min read',
    readTimeMinutes: 5,
    category: 'AI Agents',
    tags: ['AI Agents', 'Small Business', 'Automation', 'Multi-Agent', 'Dooza Crew'],
    image: 'https://i.ytimg.com/vi/1r2jewbE7r0/maxresdefault.jpg',
    imageAlt: 'Video thumbnail for AI Agents Explained: What They Actually Do for Your Business by Griffin Wooldridge',
    slug: 'ai-agents-explained-what-they-do-for-your-business',
    video: {
        name: 'AI Agents Explained: What They Actually Do for Your Business',
        description: 'Griffin Wooldridge explains how AI agents differ from chatbots and basic automation, how the 4-step agent loop works, and how to evaluate an AI agent platform.',
        thumbnailUrl: 'https://i.ytimg.com/vi/1r2jewbE7r0/maxresdefault.jpg',
        embedUrl: 'https://www.youtube.com/embed/1r2jewbE7r0',
        uploadDate: '2026-12-02',
    },
    tocData: [
        { id: 'short-answer', label: 'Short answer' },
        { id: 'watch', label: 'Watch the video' },
        { id: 'chatbot-vs-agent', label: 'Chatbot vs. automation vs. AI agent' },
        { id: 'four-step-loop', label: 'The 4-step loop inside an agent' },
        { id: 'three-tests', label: '3 tests before picking a platform' },
        { id: 'how-to-start', label: 'How to start with Dooza Crew' },
        { id: 'faq', label: 'FAQ' },
    ],
    faqData: [
        { question: 'What is the difference between a chatbot, automation, and an AI agent?', answer: 'A chatbot waits for your prompt and replies with text. Basic automation follows fixed rules every time. An AI agent reads the context, uses connected tools like your calendar or inbox, and chooses the next step toward a goal—pausing for your approval on important actions.' },
        { question: 'Why do small businesses use multiple specialized AI agents instead of one?', answer: 'One general-purpose agent gets stretched thin across marketing, scheduling, and support. Specialized agents with shared business context and an orchestrator handle each job more reliably without duplicating work.' },
        { question: 'What should I check before trusting an AI agent with customer work?', answer: 'Check three things: shared context (does it know your services without repeating yourself?), honest tool use (does it ask when data is missing instead of guessing?), and human approvals before sending messages or making payments.' },
    ],
    content: `<p><em>Video: <a href="${YT}" target="_blank" rel="noopener noreferrer">AI Agents Explained: What They Actually Do for Your Business</a> by Griffin Wooldridge (published December 2, 2026).</em></p>

<h2 id="short-answer">Short answer</h2>
<p><strong>An AI agent is software that plans and takes multi-step action toward a business goal using your tools—instead of just answering one prompt.</strong> For small businesses, the practical setup is human-in-the-loop: specialized agents do the legwork (reading inquiries, checking your calendar, drafting replies) and pause for your sign-off before anything goes to a customer or involves money.</p>

<h2 id="watch">Watch: AI Agents Explained for Small Business Owners</h2>
<div class="my-6 aspect-video w-full overflow-hidden rounded-xl border border-slate-200">
  <iframe class="h-full w-full" src="https://www.youtube.com/embed/1r2jewbE7r0" title="AI Agents Explained: What They Actually Do for Your Business" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

<h2 id="chatbot-vs-agent">Chatbot vs. basic automation vs. AI agent</h2>
<ul>
  <li><strong>Chatbot (responds):</strong> You paste a customer email, it writes a paragraph, and then it waits. You still check your calendar, send the reply, and track follow-ups.</li>
  <li><strong>Basic automation (follows rules):</strong> When a form is submitted, it sends the exact same confirmation email every time, regardless of what the lead asked.</li>
  <li><strong>AI agent (decides):</strong> It reads that a lead wants a landing page next month, checks your real calendar availability, drafts a contextual reply with two call times, and flags it for your approval.</li>
</ul>

<h2 id="four-step-loop">The 4-step loop inside an AI agent</h2>
<p>Under the hood, every reliable agent repeats four steps: <strong>Plan</strong> the next move toward the goal, <strong>Act</strong> using a connected tool (calendar, inbox, CRM), <strong>Observe</strong> what the tool returned, and <strong>Decide</strong> whether to continue, finish, or ask you. Because small business owners wear many hats, specialized agents sharing one workspace outperform a single generalist bot.</p>

<h2 id="three-tests">3 tests before picking an AI agent platform</h2>
<ol>
  <li><strong>Context:</strong> Does the team share one workspace of your services and goals, or do you have to repeat yourself?</li>
  <li><strong>Tool use:</strong> Can it pull real data from your tools—and ask you instead of guessing when something is missing?</li>
  <li><strong>Approvals:</strong> Can you review what the agent is about to send or change before it reaches a customer?</li>
</ol>

<h2 id="how-to-start">How to start without complex setup</h2>
<p>In the video, Griffin walks through Symphony by Wix as one multi-agent example. If you want a coordinated team of AI agents that gives each agent its own computer and browser, includes phone calls, is free to use, and always asks for your approval before clicking Send or Pay, try <a href="${CREW}"><strong>Dooza Crew</strong></a>.</p>`,
};
