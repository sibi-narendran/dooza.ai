// Draft 2026-11-25. Facts only from /home/trajan/content/explainer/lovable-45-people-100m/sources.md + verified primary URLs (techcrunch.com, github.com/AntonOsika/gpt-engineer).
// No unverified quotes used.
import { yt } from './helpers';

const VIDEO_ID = 'CcP14QjOGz4';
const VIDEO_TITLE = '45 Employees. $100M ARR. 8 Months.';

const TC_URL = 'https://techcrunch.com/2025/07/23/eight-months-in-swedish-unicorn-lovable-crosses-the-100m-arr-milestone/';
const GH_URL = 'https://github.com/AntonOsika/gpt-engineer';
const CREW = 'https://crew.dooza.ai/?utm_source=dooza.ai&utm_medium=blog&utm_content=lovable-45-people-100m-arr-8-months';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

const post = {
    id: 646,
    title: 'How Lovable Hit $100M ARR in 8 Months With 45 Employees',
    seoTitle: 'Lovable: $100M ARR in 8 Months With 45 Employees',
    seoDescription: 'Stockholm startup Lovable crossed $100M ARR in 8 months with 45 full-time employees (~$2.2M per person). How an open-source repo beat giant sales teams.',
    excerpt: 'Stockholm AI app builder Lovable crossed $100 million in annual recurring revenue in 8 months with 45 full-time employees—about $2.2M ARR per employee—after starting as the open-source GPT Engineer repo on GitHub.',
    author: 'Dooza Team',
    date: '2026-11-25',
    modifiedDate: '2026-11-25',
    readTime: '4 min read',
    readTimeMinutes: 4,
    category: 'AI News',
    tags: ['Lovable', 'Anton Osika', 'Lean Teams', 'Bootstrapping', 'Vibe Coding', 'AI Agents', 'Dooza Video'],
    image: '/blog/lovable-45-people-100m-arr-8-months.jpg',
    imageAlt: 'Small team of 45 builders powering a $100M ARR software platform from a single workspace',
    slug: 'lovable-45-people-100m-arr-8-months',
    video: {
        name: VIDEO_TITLE,
        description: 'How Stockholm-based Lovable crossed $100M ARR in 8 months with 45 full-time employees (~$2.2M per employee) starting from an open-source GitHub repo.',
        thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
        uploadDate: '2026-11-23',
    },
    tocData: [
        { id: 'short-answer', label: 'How Lovable did it' },
        { id: 'open-source-root', label: 'The GitHub origin' },
        { id: 'zero-enterprise-reps', label: 'Growth without a big sales floor' },
        { id: 'small-business-lesson', label: 'What small teams can copy' },
        { id: 'where-dooza-fits', label: 'Where Dooza Crew fits' },
        { id: 'faq', label: 'FAQ' },
    ],
    content: `<p>Swedish AI app builder Lovable crossed $100 million in annual recurring revenue (ARR) in eight months after its commercial launch, running with 45 full-time employees—roughly $2.2 million in ARR per employee—as ${a(TC_URL, 'TechCrunch reported in July 2025')}. Co-founded in Stockholm by CEO Anton Osika and CTO Fabian Hedin, Lovable started from the open-source ${a(GH_URL, 'GPT Engineer project on GitHub')} rather than a large outbound sales floor. The takeaway for small businesses: a tiny team using AI leverage can ship and scale like a much larger company.</p>
<ul>
<li><strong>$100M ARR in 8 months:</strong> Reached $100M in annual recurring revenue eight months after its late-2024 commercial launch (${a(TC_URL, 'TechCrunch')}).</li>
<li><strong>45 full-time employees:</strong> Operated at roughly $2.2M ARR per employee at the $100M milestone.</li>
<li><strong>Open-source origin:</strong> Grew out of ${a(GH_URL, 'AntonOsika/gpt-engineer')} on GitHub before launching as a hosted product.</li>
<li><strong>Product-led distribution:</strong> Built momentum through developer community, Discord, and letting non-engineers ship apps in plain English.</li>
</ul>
${yt(VIDEO_ID, VIDEO_TITLE)}
<p class="text-sm text-slate-500">Video: “${VIDEO_TITLE}” by Dooza (@thedooza) on YouTube. <a href="https://www.youtube.com/shorts/${VIDEO_ID}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>.</p>

<h2 id="short-answer">How did Lovable reach $100M ARR with 45 people?</h2>
<p>Lovable kept headcount at 45 full-time people while letting users build and deploy full web applications through plain-English prompts. Instead of hiring separate layers for manual onboarding, custom demos, and hand-coded prototypes, the product itself handled creation and iteration at software speed.</p>

<h2 id="open-source-root">How did an open-source GitHub repo become Lovable?</h2>
<p>Before Lovable launched commercially in late 2024, Anton Osika built ${a(GH_URL, 'GPT Engineer')} as an open-source CLI tool on GitHub. That repo gave the Stockholm team an active community of builders and early feedback long before paid tiers existed, turning open-source momentum into immediate commercial demand.</p>

<h2 id="zero-enterprise-reps">Why did product-led growth beat a giant sales team?</h2>
<p>Early growth came from users sharing what they built, a large Discord community, and self-serve sign-ups rather than a large enterprise sales floor. Still, scaling to $100M ARR in eight months brings real trade-offs—rapidly shipped AI-generated apps still require security review, reliable hosting, and human oversight before going to production.</p>

<h2 id="small-business-lesson">What can small businesses copy from a 45-person $100M team?</h2>
<p>You do not need to build a developer tool to run lean. A 1-to-10 person service or local business can remove manual bottlenecks—lead follow-up, research, content drafts, and billing disputes—so a small team produces the output of a full back office. See how we apply this to <a href="/sales">AI sales outreach</a> and <a href="/dispute">automated bill disputes</a>.</p>

<h2 id="where-dooza-fits">Where Dooza Crew fits</h2>
<p><a href="${CREW}">Dooza Crew</a> (our product) gives small businesses that same tiny-team leverage: a hosted team of AI agents that handle research, writing, outreach, and phone calls from one shared chat—free to use (install the app and start). Every agent has its own private browser and workspace, and asks you to Approve, Edit, or Reject before clicking Send or Pay.</p>

<h2 id="faq">Frequently Asked Questions</h2>
<p><strong>How many employees did Lovable have at $100M ARR?</strong><br>When Lovable crossed $100M ARR in July 2025, TechCrunch reported the company had 45 full-time employees—about $2.2 million in ARR per employee.</p>
<p><strong>How long did it take Lovable to hit $100M ARR?</strong><br>Lovable reached $100M ARR in eight months following its late-2024 commercial launch.</p>
<p><strong>Who founded Lovable and how did it start?</strong><br>Lovable was co-founded in Stockholm by CEO Anton Osika and CTO Fabian Hedin, originating from the open-source GPT Engineer repository on GitHub.</p>`,
    faqData: [
        {
            question: 'How many employees did Lovable have at $100M ARR?',
            answer: 'When Lovable crossed $100M ARR in July 2025, TechCrunch reported the company had 45 full-time employees—about $2.2 million in ARR per employee.',
        },
        {
            question: 'How long did it take Lovable to hit $100M ARR?',
            answer: 'Lovable reached $100M ARR in eight months following its late-2024 commercial launch.',
        },
        {
            question: 'Who founded Lovable and how did it start?',
            answer: 'Lovable was co-founded in Stockholm by CEO Anton Osika and CTO Fabian Hedin, originating from the open-source GPT Engineer repository on GitHub.',
        },
    ],
};

export default post;
