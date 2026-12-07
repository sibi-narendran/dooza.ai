// AI receptionist pricing benchmark (October 2026). Original data: every price was checked on the
// vendor's own pricing page on 2026-10-06 (AptaBook 2026-10-08; OnCrew and Phonely overage 2026-10-09; Marlie 2026-10-14). Raw data: Alive-Web content/research/ai-receptionist-pricing-2026-10.json.
// Feeds /ai-receptionist. Process: playbooks/BLOG_WRITING.md (answer first, sourced, honest verdicts).
import { src, yt, pilotLine } from './helpers';

const CHECKED = 'checked October 6, 2026';
const U = {
    upfirst: 'https://upfirst.ai/pricing',
    dialzara: 'https://www.dialzara.com/pricing',
    allo: 'https://www.withallo.com/pricing',
    ringcentral: 'https://www.ringcentral.com/pricing/ai-receptionist.html',
    rosie: 'https://heyrosie.com/pricing',
    rosieTerms: 'https://heyrosie.com/legal/terms',
    trillet: 'https://www.trillet.ai/pricing',
    phonely: 'https://www.phonely.ai/pricing',
    goodcall: 'https://www.goodcall.com/pricing',
    nextiva: 'https://www.nextiva.com/products/ai-receptionist',
    nextivaTrial: 'https://www.nextiva.com/x/xbert-ai-trial-30day-signup',
    frontdesk: 'https://www.myaifrontdesk.com/pricing',
    ringly: 'https://www.ringly.io/pricing',
    smithAi: 'https://smith.ai/pricing/ai-receptionist',
    smithHuman: 'https://smith.ai/pricing/receptionists',
    nextphone: 'https://www.getnextphone.com/pricing',
    quo: 'https://www.quo.com/pricing',
    retell: 'https://www.retellai.com/pricing',
    synthflow: 'https://synthflow.ai/pricing',
    abby: 'https://www.abby.com/pricing/',
    answerconnect: 'https://www.answerconnect.com/plans-direct',
    map: 'https://www.mapcommunications.com/pricing/',
    patlive: 'https://www.patlive.com/pricing/',
    ruby: 'https://www.ruby.com/pricing/',
    numa: 'https://www.numa.com/pricing',
    dialpad: 'https://www.dialpad.com/pricing/',
    aptabook: 'https://aptabook.com/pricing',
    oncrew: 'https://oncrew.ai/pricing',
    marlie: 'https://www.marlie.ai/pricing',
};

const faq = [
    { question: 'How much does an AI receptionist cost?', answer: 'Standalone AI receptionists cost $0 to $199 per month across the 24 vendors we benchmarked (checked October 6–14, 2026), with most small-business plans landing between $49 and $99/month plus $0.20–$0.50/minute or $0.45–$3.00/call in overages. For 100 three-minute calls a month, AI tools run roughly $64 to $212.50 versus $395 to $1,380 for human answering services. If you want phone answering included inside an AI employee workspace with no separate phone service to buy, Dooza Crew (our product, crew.dooza.ai) is free to use—install the app and start.' },
    { question: 'How much does an AI receptionist cost for 100 calls a month?', answer: 'For 100 calls of about 3 minutes each (300 minutes), list prices ranged from about $64 (Quo Sona Tier 3 + annual seat) or $66.50 (Marlie Basic) to $212.50 (Smith.ai Pro plus its $2.50 per-call overage) across 16 AI services we could price exactly. Human answering services cost $395 to $1,380 for the same volume (AnswerConnect, MAP Communications, PATLive, Smith.ai Virtual Receptionists, Abby Connect).' },
    { question: 'Is an AI receptionist cheaper than a human answering service?', answer: 'Yes. For 100 calls a month, the AI services we priced cost $49 to $213 against $395 to $1,380 for the five human answering services we priced, roughly 2 to 28 times less. On Smith.ai’s own price sheet, human receptionists cost $8.50 to $11.50 per extra call and its AI receptionist $2.00 to $3.00 per call (checked October 6, 2026). Human services still win for complex, emotional or high-stakes calls.' },
    { question: 'How are AI receptionists billed?', answer: 'Five ways: per minute in bundles (most common: Dialzara, Rosie, Trillet, RingCentral AIR, My AI Front Desk, Phonely, OnCrew), per call or conversation (Upfirst, Smith.ai, Quo, Ringly, Nextiva XBert, AptaBook), flat unlimited (NextPhone), per unique caller (Goodcall), or as a per-seat add-on to a phone system (Allô, Quo, RingCentral RingEX).' },
    { question: 'What hidden costs should I check before buying an AI receptionist?', answer: 'Check what happens when you go over: some vendors charge per extra minute, Rosie moves you to the next plan automatically, and Goodcall meters unique callers instead of minutes. Also check whether the product needs a paid phone seat (Allô, Quo, the RingCentral add-on), billing increments (RingCentral rounds to 30 seconds), and refund terms (Rosie says payments are nonrefundable).' },
    { question: 'Does Dooza offer an AI receptionist?', answer: 'Not as a separate product. Dooza Crew agents take phone calls too. It is included in your Crew plan, so there is no separate phone service to buy. Dooza Crew is free to use.' },
];

export default {
    id: 410,
    title: 'AI Receptionist Pricing 2026: $0–$199/mo, 24 Compared',
    seoTitle: 'AI Receptionist Pricing 2026: $0–$199/mo, 24 Compared',
    seoDescription: 'AI receptionist pricing from 24 vendor pages: entry plans $0–$199/mo (most $49–$99). Real cost of 100 calls/mo, billing models & hidden fees compared.',
    excerpt: 'We checked the pricing pages of 24 AI receptionist and answering services on October 6–14, 2026. Entry plans run $0 to $199 a month; 100 calls a month costs about $49 to $213 with AI, versus $395 to $1,380 with a human answering service.',
    author: 'Dooza Team',
    date: '2026-10-06',
    modifiedDate: '2026-12-07',
    readTime: '9 min read',
    readTimeMinutes: 9,
    category: 'Comparison',
    tags: ['AI Receptionist Pricing', 'AI Receptionist Cost', 'AI Answering Service Pricing', 'Virtual Receptionist Cost', 'AI Receptionist'],
    image: '/blog/ai-receptionist-pricing.png',
    imageAlt: 'Bar chart: monthly cost of 100 calls (about 300 minutes) on 15 AI receptionist services, from $49 to $213, compared with $395 to $1,380 for five human answering services. Prices checked October 6–9, 2026.',
    slug: 'ai-receptionist-pricing',
    video: [{
        name: 'How Much Does an AI Receptionist or Answering Service Cost?',
        description: "AI receptionist and answering service prices from vendors' own pricing pages: entry plans, overage, and what 100 calls a month costs with AI vs a human service. Made by Dooza.",
        thumbnailUrl: 'https://i.ytimg.com/vi/iIFr5J11Xiw/maxresdefault.jpg',
        embedUrl: 'https://www.youtube.com/embed/iIFr5J11Xiw',
        contentUrl: 'https://www.youtube.com/watch?v=iIFr5J11Xiw',
        uploadDate: '2026-10-08',
        duration: 'PT3M52S',
    }, {
        name: '9 AI Receptionists & Answering Services Compared (2026)',
        description: "Nine AI receptionists and answering services priced the same way for 100 calls a month, and what each plan actually does (booking, transfers, texts). Made by Dooza.",
        thumbnailUrl: 'https://i.ytimg.com/vi/rwzAhVuBQOY/maxresdefault.jpg',
        embedUrl: 'https://www.youtube.com/embed/rwzAhVuBQOY',
        contentUrl: 'https://www.youtube.com/watch?v=rwzAhVuBQOY',
        uploadDate: '2026-10-08',
        duration: 'PT3M47S',
    }],
    tocData: [
        { id: 'short-answer', label: 'Short answer' },
        { id: 'entry-prices', label: 'Entry prices, 18 AI services' },
        { id: 'cost-100-calls', label: 'What 100 calls a month costs' },
        { id: 'billing-models', label: 'How you get billed' },
        { id: 'hidden-costs', label: 'Hidden costs to check' },
        { id: 'human-vs-ai', label: 'AI vs human answering' },
        { id: 'cheapest', label: 'Cheapest AI receptionists' },
        { id: 'which-fits', label: 'Which one fits' },
        { id: 'dooza', label: 'Where Dooza fits' },
        { id: 'method', label: 'How we checked' },
        { id: 'faq', label: 'FAQ' },
    ],
    content: `<p><em>Updated October 21, 2026. Every price below was checked October 6–14, 2026 on the vendor’s own pricing page, linked in each row. Dooza sells Dooza Crew, whose agents take phone calls too (free to use), so we are not neutral; we list our method and every source so you can check us. Prices change often: confirm on the vendor’s page before you buy.</em></p>

<h2 id="short-answer">How much does an AI receptionist cost?</h2>
<p><strong>A self-serve AI receptionist costs $0 to $199 a month for an entry plan, and most small-business plans cost $49 to $99 a month (19 AI services, prices checked October 6–14, 2026).</strong> For comparison, Dooza Crew agents take phone calls too, included in a plan that is free to use (<a href="https://crew.dooza.ai">details</a>). Extra usage runs $0.20 to $0.50 a minute or $0.45 to $3.00 a call. For a typical small business taking 100 calls a month, the AI services we could price exactly cost about $49 to $213 a month. A human answering service costs $395 to $1,380 for the same calls.</p>
<p>The sticker price matters less than the billing unit. Per-minute, per-call, per-caller and flat plans can swing the bill by 3x at the same call volume. The table and the 100-call comparison below show where. Similarly, <a href="https://www.hexonasystems.com/blog/best-ai-receptionist-for-small-business" target="_blank" rel="noopener noreferrer">Hexona Systems’ November 2026 AI receptionist comparison</a> notes that self-serve apps like Dialzara and Rosie start under $50/month while Smith.ai adds live human backup, <a href="https://www.netsysgroup.com/blog/best-ai-receptionist-software" target="_blank" rel="noopener noreferrer">NetSys Group’s 2026 pricing comparison</a> highlights how minute-based rounding vs. per-call billing changes real monthly bills, and <a href="https://www.getnextphone.com/blog/ai-receptionist-app" target="_blank" rel="noopener noreferrer">NextPhone’s 2026 guide</a> notes that small businesses miss 60–80% of incoming calls.</p>

<p>Our October 6–8 check in a 4-minute video:</p>
${yt('iIFr5J11Xiw', 'How Much Does an AI Receptionist or Answering Service Cost?')}

<h2 id="entry-prices">AI receptionist entry prices: 18 services compared</h2>
<table>
<thead><tr><th>Service</th><th>Entry plan / month</th><th>Included</th><th>Overage</th><th>Billed by</th><th>Trial or guarantee</th></tr></thead>
<tbody>
<tr><td>${src(U.upfirst, 'Upfirst')}</td><td>$24.95 ($20 billed yearly)</td><td>30 calls</td><td>$1.50 a call</td><td>Call</td><td>14-day free trial</td></tr>
<tr><td>${src(U.dialzara, 'Dialzara')}</td><td>$29</td><td>60 minutes</td><td>$0.48 a minute</td><td>Minute</td><td>7-day free trial</td></tr>
<tr><td>${src(U.allo, 'Allô')} AI Receptionist</td><td>$45 add-on ($32 billed yearly), plus a phone seat</td><td>No cap stated</td><td>n/a</td><td>Seat</td><td>7-day trial</td></tr>
<tr><td>${src(U.ringcentral, 'RingCentral AIR')}</td><td>$49 standalone, $39 as a RingEX add-on</td><td>100 minutes</td><td>$0.50 a minute, 30-second increments</td><td>Minute</td><td>14-day free trial</td></tr>
<tr><td>${src(U.rosie, 'Rosie')}</td><td>$49</td><td>250 minutes</td><td>None: moves you to the next plan</td><td>Minute</td><td>7-day trial</td></tr>
<tr><td>${src(U.marlie, 'Marlie')}</td><td>$49 Basic (no call transfer on Basic)</td><td>250 minutes</td><td>$0.35 a minute ($0.30 on Pro, $0.25 on Premium) (checked Oct 14)</td><td>Minute</td><td>14-day free trial</td></tr>
<tr><td>${src(U.trillet, 'Trillet')}</td><td>$49</td><td>150 minutes</td><td>$0.20 a minute</td><td>Minute</td><td>28-day money-back</td></tr>
<tr><td>${src(U.aptabook, 'AptaBook')}</td><td>$49</td><td>50 conversations (calls, chat or email count the same)</td><td>None: moves you to the next plan</td><td>Conversation</td><td>15-day free trial</td></tr>
<tr><td>${src(U.oncrew, 'OnCrew')} (home-service contractors)</td><td>$49 Starter</td><td>250 minutes</td><td>$0.49/min Starter ($0.39 Pro, $0.29 Business) (checked Nov 25)</td><td>Minute</td><td>14-day free trial, no card</td></tr>
<tr><td>${src(U.phonely, 'Phonely')}</td><td>$0 (100 min) or $50 Starter</td><td>Starter: 200 minutes</td><td>$0.25 a minute on Starter, $0.30 on Pro (checked Oct 9)</td><td>Minute</td><td>Free plan</td></tr>
<tr><td>${src(U.goodcall, 'Goodcall')}</td><td>$79 Starter; $129 Growth; $299 Scale (checked October 22, 2026)</td><td>Unlimited minutes; 100, 500 or 2,000 unique customers a month</td><td>79¢ (Starter), 26¢ (Growth), 15¢ (Scale) per extra customer</td><td>Unique caller</td><td>Trial, length not stated</td></tr>
<tr><td>${src(U.nextiva, 'Nextiva XBert')}</td><td>$99 list; $49 on Nextiva’s ${src(U.nextivaTrial, '30-day free trial offer page')} (checked Oct 14)</td><td>100 interactions (calls, texts or chats)</td><td>$0.99 an interaction</td><td>Interaction</td><td>30-day money-back</td></tr>
<tr><td>${src(U.frontdesk, 'My AI Front Desk')}</td><td>$99 ($79 yearly)</td><td>200 minutes, plus chat and SMS</td><td>$0.25 a minute</td><td>Minute</td><td>7-day free trial</td></tr>
<tr><td>${src(U.ringly, 'Ringly.io')}</td><td>$99 minimum</td><td>50 conversations</td><td>$1.99 a conversation</td><td>Conversation</td><td>30-day money-back</td></tr>
<tr><td>${src(U.smithAi, 'Smith.ai AI Receptionist')}</td><td>$0 Free (25 calls) or $150 Pro</td><td>Pro: 75 calls</td><td>Free plan: $3.00 a call; Pro: $2.50 a call</td><td>Call</td><td>Free plan</td></tr>
<tr><td>${src(U.quo, 'Quo (OpenPhone) Sona')}</td><td>$0 (10 calls) to $199 (600 calls), plus a $15–$47 seat</td><td>10 to 600 calls</td><td>$1.00 down to $0.45 a call</td><td>Call + seat</td><td>7-day trial</td></tr>
<tr><td>${src(U.nextphone, 'NextPhone')}</td><td>$199 ($166 yearly)</td><td>Unlimited calls</td><td>None</td><td>Flat</td><td>7-day free trial</td></tr>
<tr><td>${src(U.retell, 'Retell AI')} (build it yourself)</td><td>Usage only, $10 free credits</td><td>n/a</td><td>$0.07–$0.31 a minute</td><td>Minute</td><td>$10 credits</td></tr>
<tr><td>${src(U.synthflow, 'Synthflow')}</td><td>Enterprise only, from $30,000 a year</td><td>Scoped</td><td>Scoped</td><td>Contract</td><td>None stated</td></tr>
</tbody>
</table>
<p>Not priced publicly: ${src(U.numa, 'Numa')} (demo only) and ${src(U.dialpad, 'Dialpad AI Agent')} (credits sold through sales). We left out third-party estimates for both.</p>

<h2 id="cost-100-calls">What 100 calls a month costs on each service</h2>
<p>Entry prices don’t compare like for like, so we priced one workload: <strong>100 calls a month, about 3 minutes each (300 minutes), each from a different caller.</strong> For every service we took the cheapest plan that covers it, plus that plan’s published overage.</p>
<table>
<thead><tr><th>Service</th><th>Cost for 100 calls (300 min)</th><th>How it adds up</th></tr></thead>
<tbody>
<tr><td>Quo Sona</td><td>about $64</td><td>Tier 3 $49 (100 calls) + Quo seat from $15 (billed yearly; $19 monthly)</td></tr>
<tr><td>Marlie</td><td>$66.50</td><td>Basic $49 (250 min) + 50 × $0.35 (checked Oct 14, 2026)</td></tr>
<tr><td>Upfirst</td><td>$69.95</td><td>Premium $59.95 (90 calls) + 10 × $1</td></tr>
<tr><td>OnCrew</td><td>$73.50</td><td>Starter $49 (250 min) + 50 × $0.49 (checked Nov 25, 2026)</td></tr>
<tr><td>Phonely</td><td>$75</td><td>Starter $50 (200 min) + 100 × $0.25 (checked Oct 9; the page also lists 250 Starter minutes and a $0.35 rate in places, so $62.50 to $85)</td></tr>
<tr><td>Trillet</td><td>$79</td><td>$49 (150 min) + 150 × $0.20</td></tr>
<tr><td>Goodcall</td><td>$79</td><td>Starter: unlimited minutes, 100 unique customers a month</td></tr>
<tr><td>Nextiva XBert</td><td>$99</td><td>100 interactions included ($49 on Nextiva’s separate trial offer page, checked Oct 14, 2026)</td></tr>
<tr><td>AptaBook</td><td>$99</td><td>100 conversations exceed Solo’s 50, so Starter $99 (400 conversations), no overage</td></tr>
<tr><td>My AI Front Desk</td><td>$124</td><td>$99 (200 min) + 100 × $0.25</td></tr>
<tr><td>Dialzara</td><td>$135</td><td>$99 (220 min) + 80 × $0.45</td></tr>
<tr><td>RingCentral AIR (standalone)</td><td>$149</td><td>$49 (100 min) + 200 × $0.50</td></tr>
<tr><td>Rosie</td><td>$149</td><td>300 min exceeds the $49 plan, so you move to the $149 plan (1,000 min)</td></tr>
<tr><td>Ringly.io</td><td>$198.50</td><td>$99 (50 conversations) + 50 × $1.99</td></tr>
<tr><td>NextPhone</td><td>$199</td><td>Flat, unlimited calls</td></tr>
<tr><td>Smith.ai AI Receptionist</td><td>$212.50</td><td>Pro $150 (75 calls) + 25 × $2.50 (the Free plan would cost $225: 25 calls + 75 × $3.00)</td></tr>
<tr><td colspan="3"><em>Human answering services, same 100 calls</em></td></tr>
<tr><td>AnswerConnect</td><td>$395</td><td>Growth plan, 300 minutes (${src(U.answerconnect, 'AnswerConnect plans')}, checked October 7, 2026)</td></tr>
<tr><td>MAP Communications</td><td>$403</td><td>Enterprise $339 (250 min) + 50 × $1.28 (${src(U.map, 'MAP pricing')}, checked October 7, 2026)</td></tr>
<tr><td>PATLive</td><td>$479</td><td>300-minute plan; the 200-minute plan plus overage would cost more (${src(U.patlive, 'PATLive pricing')}, checked October 7, 2026)</td></tr>
<tr><td>Smith.ai Virtual Receptionists</td><td>$915</td><td>Basic $810 (90 calls) + 10 × $10.50</td></tr>
<tr><td>Abby Connect (human answering)</td><td>$1,380</td><td>300 human minutes is over Professional’s 200, so Growth (500 minutes). Abby counts AI minutes at half, so 300 AI minutes would fit Professional at $599.</td></tr>
</tbody>
</table>
<p>At 100 calls a month the cheapest and the most expensive AI service differ by about 4.3x (about $64 against $212.50). Try your own numbers in our <a href="/ai-receptionist-cost-calculator">AI receptionist cost calculator</a>. Allô is left out because its add-on has no usage cap and needs a phone seat.</p>
<p>Your numbers will differ if calls are longer, if the same customers call repeatedly (cheaper on Goodcall), or if you need texts and chat too (Nextiva and My AI Front Desk count those).</p>

<p>Nine of these services compared plan by plan, including which plans book appointments and transfer calls, in a 4-minute video:</p>
${yt('rwzAhVuBQOY', '9 AI Receptionists & Answering Services Compared (2026)')}

<h2 id="billing-models">How AI receptionists bill you</h2>
<ul>
<li><strong>Per minute in bundles</strong>: Dialzara, Rosie, Trillet, RingCentral AIR, My AI Front Desk, Phonely, OnCrew. Cheapest when calls are short.</li>
<li><strong>Per call or conversation</strong>: Upfirst, Smith.ai, Quo, Ringly, Nextiva XBert. Predictable when calls run long.</li>
<li><strong>Flat and unlimited</strong>: NextPhone. Worth it only at high volume.</li>
<li><strong>Per unique caller</strong>: Goodcall. Good when the same customers call often.</li>
<li><strong>Per seat, as an add-on to a phone system</strong>: Allô, Quo, the RingCentral RingEX add-on. Count the seat in the price.</li>
</ul>

<h2 id="hidden-costs">Hidden costs to check before you buy</h2>
<ul>
<li><strong>What happens at the limit.</strong> Rosie moves you to the next plan automatically instead of charging per minute (${src(U.rosieTerms, 'Rosie terms')}), and its terms say payments are nonrefundable.</li>
<li><strong>Billing increments.</strong> RingCentral rounds usage to 30-second increments, so a 31-second call bills as one minute.</li>
<li><strong>A required phone seat.</strong> Quo and Allô sell the AI receptionist on top of a paid phone seat.</li>
<li><strong>Setup work.</strong> Self-serve tools are cheap because you write the scripts, FAQs, routing and calendar rules yourself. Budget a few hours, then ongoing tuning when it gets things wrong.</li>
<li><strong>Build-it-yourself platforms.</strong> Retell’s $0.07–$0.31 a minute is for developers. You still need someone to build, host and maintain the agent.</li>
<li><strong>Downstream cleanup time.</strong> As <a href="https://smash.vc/best-ai-answering-services/" target="_blank" rel="noopener noreferrer">Smash.vc’s hands-on AI answering review</a> warns, a phone agent that generates messy transcripts forces staff to spend more time fixing notes than they would have spent answering the phone.</li>
</ul>

<h2 id="human-vs-ai">AI receptionist vs human answering service</h2>
<p>Smith.ai sells both, which makes for a clean comparison on one price sheet: its human receptionists charge $8.50 to $11.50 for each call over the plan, while its AI receptionist works out at $2.00 to $3.00 a call (${src(U.smithHuman, 'Smith.ai human plans')}, ${src(U.smithAi, 'Smith.ai AI plans')}, ${CHECKED}). In our 100-call scenario, AI services cost roughly 2 to 28 times less than the five human services we priced (~$64–$213 against $395–$1,380). Per-minute answering services such as AnswerConnect, MAP and PATLive are the cheapest human option.</p>
<p>Humans are still the better pick for upset customers, complex intake (legal, medical), and calls where one mistake costs more than a year of the service. Hybrids exist: ${src(U.abby, 'Abby Connect')} mixes human and AI minutes on one plan, and ${src(U.ruby, 'Ruby')} adds AI features to its human plans from $250 a month. In its November 2026 comparison, <a href="https://onescalesystem.com/blog/ai-receptionist-vs-answering-service" target="_blank" rel="noopener noreferrer">One Scale System</a> similarly recommends a hybrid setup for local service businesses: AI for routine calls and after-hours booking, and a person for emergencies and complaints. In its virtual receptionist buying guide (updated August 28, 2026), <a href="https://www.getaira.io/blog/best-virtual-receptionist-small-business" target="_blank" rel="noopener noreferrer">AIRA</a> similarly notes that 24/7 AI coverage starts at $24.95/month while live human answering starts around $149/month (AnswerConnect) to $235/month (Ruby Receptionist for 50 minutes). <a href="https://getvoip.com/ai-receptionists/" target="_blank" rel="noopener noreferrer">GetVoIP’s AI receptionist evaluation</a> (updated October 9, 2026) also stresses testing how a voice agent handles interruptions, appointment changes, and human handoffs before committing to a plan. <a href="https://thoughtly.com/blog/best-ai-virtual-receptionists-for-lead-qualification-2026" target="_blank" rel="noopener noreferrer">Thoughtly’s 2026 lead-qualification guide</a> adds that buyers should evaluate how quickly a voice agent qualifies inbound leads and syncs structured fields directly to a CRM.</p>

<h2 id="cheapest">Which AI receptionist is cheapest?</h2>
<p>On sticker price, the free plans are Phonely ($0 for 100 minutes), Smith.ai (free for 25 calls, then $3.00 a call) and Quo Sona ($0 for 10 calls, plus a phone seat). The cheapest paid entry plan in the table is Upfirst at $24.95 a month for 30 calls, then Dialzara at $29 for 60 minutes. Cheap entry plans run out fast: at 100 calls a month, use the 100-call comparison above, not the entry price.</p>

<h2 id="which-fits">Which AI receptionist fits which business</h2>
<ul>
<li><strong>Under 50 calls a month, tight budget:</strong> a free tier (Smith.ai, Phonely, Quo) or Upfirst at $24.95.</li>
<li><strong>Short, simple calls (hours, directions, booking):</strong> per-minute plans like Trillet or Dialzara.</li>
<li><strong>Long calls or unpredictable length:</strong> per-call plans like Upfirst or Nextiva.</li>
<li><strong>Already on RingCentral, Quo or Allô:</strong> their add-on avoids a second phone system.</li>
<li><strong>Hundreds of calls a month:</strong> flat plans like NextPhone become the cheapest per call.</li>
<li><strong>You don’t want to set it up or tune it yourself:</strong> a done-for-you service (below).</li>
</ul>

<h2 id="dooza">Where Dooza fits</h2>
<p>Dooza does not sell a separate AI receptionist. <a href="https://crew.dooza.ai">Dooza Crew</a> is AI agents (a lead agent plus helper agents) you chat with on web or phone, and Crew agents take phone calls too. It is included in your Crew plan, so there is no separate phone service to buy. The plan is free to use. If you need a phone-only service with the features in the table above, pick one of those vendors.</p>
<p>Not sure which option fits your call volume? <a href="/book">Book a 15-minute call</a>. We’ll tell you honestly if a $25 self-serve tool is enough.</p>

<h2 id="method">How we checked these prices</h2>
<p>On October 6, 2026 we opened the pricing page of 21 AI receptionist and answering services (AptaBook added October 8 and OnCrew October 9 and Marlie October 14, 2026, so 24 in total) and recorded each plan’s price, included minutes or calls, overage, billing unit, trial and refund terms. Where we could, we read the numbers straight from the page’s HTML rather than from a summary. We excluded figures that appear only on third-party sites. The 100-call scenario uses only published prices and the rules stated above. If a vendor changes its pricing, you spot an error, or you want a service added, email <a href="mailto:achilles@dooza.org">achilles@dooza.org</a> with a link to the public pricing page and we’ll check it and update this page.</p>

<h2 id="faq">FAQ</h2>
${faq.map((f) => `<h3>${f.question}</h3>\n<p>${f.answer}</p>`).join('\n')}`,
    faqData: faq,
};
