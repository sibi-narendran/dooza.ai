// Source transcript: /home/achilles/learned/knowledge/learnings/sources/yt/20260724_jRWyjPOvMZU.txt
// Facts: content/2026-12-16-automating-construction-takeoffs-with-chatgpt.md (authored 2026-12-16; Buyer-Voice Self-Gate 5/5 PASS per Sibi DM mafeoht9).
import { yt } from './helpers';

const VIDEO_ID = 'jRWyjPOvMZU';
const VIDEO_TITLE = 'Automating Construction Takeoffs with ChatGPT | AI Quantity Surveying Tutorial';
const VIDEO_URL = 'https://www.youtube.com/watch?v=' + VIDEO_ID;
const TAKEOFF_US = '/takeoff?utm_source=dooza.ai&utm_medium=blog&utm_content=automating-construction-takeoffs-with-chatgpt-2026';
const TAKEOFF_AU = '/takeoff/au?utm_source=dooza.ai&utm_medium=blog&utm_content=automating-construction-takeoffs-with-chatgpt-2026';
const TAKEOFF_UK = '/takeoff/uk?utm_source=dooza.ai&utm_medium=blog&utm_content=automating-construction-takeoffs-with-chatgpt-2026';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

const post = {
    id: 684,
    title: 'Can ChatGPT Do Construction Takeoffs? AI Quantity Surveying Walkthrough & Real Bid-Day Limits (2026)',
    seoTitle: 'Can ChatGPT Do Construction Takeoffs? AI QS Test (2026)',
    seoDescription: 'Watch how ChatGPT builds a preliminary NRM2 takeoff & RFI list from a single PDF drawing—and where estimators still need human-checked takeoffs on live bids.',
    excerpt: 'Construction Learning demonstrates uploading an architectural drawing to ChatGPT to generate a preliminary NRM2 takeoff workbook and RFI list. Here is what works, where ChatGPT breaks on live tenders, and how to get bid-ready quantities in 10 hours.',
    author: 'Dooza Team',
    date: '2026-12-16',
    modifiedDate: '2026-12-17',
    readTime: '5 min read',
    readTimeMinutes: 5,
    category: 'Construction Takeoff',
    tags: ['ChatGPT Takeoff', 'AI Quantity Surveying', 'Construction Takeoff', 'BOQ', 'Dooza Takeoff', 'Dooza Video'],
    image: '/blog/automating-construction-takeoffs-with-chatgpt-2026.jpg',
    imageAlt: 'Video thumbnail for Automating Construction Takeoffs with ChatGPT AI Quantity Surveying Tutorial',
    slug: 'automating-construction-takeoffs-with-chatgpt-2026',
    video: {
        name: VIDEO_TITLE,
        description: 'Construction Learning tutorial showing how to prompt ChatGPT with a single-page architectural drawing to generate a preliminary NRM2 takeoff workbook, exclusions, and RFIs.',
        thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
        uploadDate: '2026-07-24',
    },
    tocData: [
        { id: 'short-answer', label: 'The short answer' },
        { id: 'what-video-shows', label: 'What the ChatGPT takeoff workflow does' },
        { id: 'works-vs-breaks', label: 'Where ChatGPT helps vs. where it breaks on live bids' },
        { id: 'bid-ready-alternative', label: 'Getting human-checked takeoffs in 10 hours' },
        { id: 'faq', label: 'FAQ' },
    ],
    faqData: [
        {
            question: 'Can ChatGPT accurately do a construction material takeoff from PDF blueprints?',
            answer: 'ChatGPT is useful for preliminary tender prep on simple drawings — listing scope items, reading door/window schedules, flagging missing notes, and drafting RFIs. However, it should not be relied on alone for final bid-day quantities on multi-page commercial sets, where mixed scales, raster PDFs, addenda, and wall-height changes require calibrated measurement and human estimator verification.',
        },
        {
            question: 'What prompt does the tutorial use for a ChatGPT quantity takeoff?',
            answer: 'In the Construction Learning walkthrough, the presenter uploads a single-page architectural drawing and instructs ChatGPT to act as a senior quantity surveyor and estimator experienced in NRM2 and PlanSwift, asking it to output a tabulated architectural takeoff, flag items it cannot quantify, list drawing shortcomings and RFIs, and generate a marked-up cross-check drawing.',
        },
        {
            question: 'How do subcontractors get fast, bid-ready takeoffs without doing them at midnight?',
            answer: 'Dooza Trade Estimating Desk (/takeoff for US CSI MasterFormat, /takeoff/au for Australian ANZSMM, /takeoff/uk for UK RICS NRM2) delivers human-checked unlocked Excel BOQs and colour-coded PDF plan markups in 10 hours, 24/7 including Christmas and New Year. Grab free unlocked workbooks at /takeoff/templates, or send your first live takeoff $0 free (no card), then $499/mo (US/AU) or £399/mo (UK) flat for up to 10 jobs/month backed by a 100% refund + $100 accuracy penalty guarantee.',
        },
    ],
    content: `<h2 id="short-answer">The Short Answer: Use ChatGPT for Scope Checklists &amp; RFIs — Not Final Bid-Day Quantities</h2>
<p><strong>ChatGPT can read a clean single-page drawing, list architectural scope items in an NRM2-ordered preliminary workbook, and draft smart tender RFIs — as shown in the tutorial below — but it is not a calibrated takeoff engine you can trust blindly on a live commercial bid.</strong> Estimators on <code>r/estimators</code> and <code>r/Construction</code> use ChatGPT to speed up spec reviews and exclusion lists, then rely on calibrated software or a human-checked estimating desk for the actual SF/LF/m² counts that decide whether a job makes money.</p>
${yt(VIDEO_ID, VIDEO_TITLE)}
<p class="text-sm text-slate-500">Video: “${VIDEO_TITLE}” by Construction Learning on YouTube, published July 24, 2026. ${a(VIDEO_URL, 'Watch on YouTube')}. Summary below is grounded directly in the video transcript.</p>

<h2 id="what-video-shows">What the ChatGPT Quantity Surveying Workflow Actually Does</h2>
<p>In the 4-minute walkthrough, the presenter tests ChatGPT on a single-page guardhouse architectural sheet containing a floor plan, roof plan, ceiling plan, elevations, room finishes, and a door/window schedule:</p>
<ol>
<li><strong>Upload the drawing PDF:</strong> Drag and drop the single-page architectural PDF directly into ChatGPT.</li>
<li><strong>Assign a senior QS role &amp; standard:</strong> Prompt ChatGPT as a senior quantity surveyor and estimator familiar with NRM2 and PlanSwift so it structures items in a standard trade order instead of a flat bullet list.</li>
<li><strong>Ask for exclusions and RFIs explicitly:</strong> Tell the model to separate what it <em>cannot</em> quantify, call out drawing shortcomings, and list recommended RFIs alongside the preliminary takeoff.</li>
<li><strong>Inspect the preliminary output:</strong> ChatGPT crops and inspects the drawing, then generates a preliminary workbook containing major quantities, assumptions, open schedules, exclusions, drawing shortcomings, RFIs, and a cross-check markup.</li>
</ol>

<h2 id="works-vs-breaks">Where ChatGPT Helps vs. Where It Breaks on Real Commercial Tenders</h2>
<table>
<thead>
<tr>
<th>Task on Bid Day</th>
<th>ChatGPT Alone</th>
<th>Human-Checked Estimating Desk (<a href="${TAKEOFF_US}">US</a> / <a href="${TAKEOFF_AU}">AU</a>)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Scope checklist &amp; RFI drafting</strong></td>
<td><strong>Strong</strong> — fast first pass on specs, missing details, and exclusions</td>
<td>Included alongside verified quantities</td>
</tr>
<tr>
<td><strong>Door/window schedule text extraction</strong></td>
<td><strong>Good on clean vector tables</strong> — still needs line-by-line check</td>
<td>Verified against both schedules and floor plans</td>
</tr>
<tr>
<td><strong>Multi-page commercial sets (40–150 sheets)</strong></td>
<td><strong>Unreliable</strong> — loses scale across mixed 1:50/1:100 or 1/8&quot;–1/4&quot; sheets and misses late addenda</td>
<td><strong>Built for it</strong> — calibrated sheet-by-sheet counts with colour-coded PDF overlays</td>
</tr>
<tr>
<td><strong>Downside protection if a count is wrong</strong></td>
<td>None — your margin absorbs the error</td>
<td><strong>100% refund + $100 accuracy penalty guarantee</strong></td>
</tr>
</tbody>
</table>

<h2 id="bid-ready-alternative">Need Bid-Ready Quantities in 10 Hours Instead of Debugging Prompts?</h2>
<p>If you are pricing commercial bids on BuildingConnected, PlanHub, or EstimateOne and cannot afford a hallucinated scale factor, <a href="${TAKEOFF_US}">Dooza Trade Estimating Desk (US)</a> and <a href="${TAKEOFF_AU}">Dooza Trade Estimating Desk Australia (/takeoff/au)</a> pair AI speed with human estimator QA:</p>
<ul>
<li><strong>First live takeoff $0 free:</strong> Send one real tender PDF (no credit card) and review our unlocked Excel sheet and colour-coded PDF markups within <strong>10 hours</strong>.</li>
<li><strong>$499/month flat (up to 10 jobs/month):</strong> Month-to-month, cancel anytime, open 24/7 right through Christmas &amp; New Year.</li>
<li><strong>Your rates stay private:</strong> We deliver raw CSI MasterFormat (<a href="${TAKEOFF_US}">US</a>), ANZSMM/NATSPEC (<a href="${TAKEOFF_AU}">Australia</a>), or RICS NRM2 (<a href="${TAKEOFF_UK}">UK, £399/mo</a>) quantities so your labour rates and margins never leave your spreadsheet. Want to inspect our Excel layout first? Grab unlocked workbooks on our <a href="/takeoff/templates">Free Construction Takeoff &amp; BoQ Templates Hub</a>.</li>
<li><strong>Zero-risk guarantee:</strong> Every paid takeoff is backed by a <strong>100% refund + $100 accuracy penalty guarantee</strong>.</li>
</ul>
<p>Want to compare DIY tools first? Read our 2026 guides on <a href="/blog/bluebeam-vs-planswift-vs-outsourced-takeoffs-2026">Bluebeam vs. PlanSwift</a>, <a href="/blog/stack-vs-on-screen-takeoff-vs-outsourced-takeoffs-2026">STACK vs. On-Screen Takeoff</a>, or <a href="/blog/buildsoft-cubit-vs-buildxact-vs-outsourced-takeoffs-australia-2026">Buildsoft Cubit vs. Buildxact in Australia</a>.</p>

<h2 id="faq">Frequently Asked Questions</h2>
<h3>Can ChatGPT accurately do a construction material takeoff from PDF blueprints?</h3>
<p>ChatGPT is helpful for preliminary scope checklists, reading clean schedules, and drafting RFIs on simple single-sheet drawings. For live commercial bids with multi-page PDFs, mixed scales, and addenda, you still need calibrated takeoff software or a human-checked estimating desk.</p>
<h3>What prompt does the tutorial use for a ChatGPT quantity takeoff?</h3>
<p>The presenter instructs ChatGPT to act as a senior quantity surveyor and estimator familiar with NRM2 and PlanSwift, asking for a tabulated architectural takeoff, a list of items it cannot quantify, drawing shortcomings, recommended RFIs, and a marked-up drawing for cross-checking.</p>
<h3>How do subcontractors get fast, bid-ready takeoffs without doing them at midnight?</h3>
<p>Upload one live plan set to <a href="${TAKEOFF_US}">Dooza US (/takeoff)</a>, <a href="${TAKEOFF_AU}">Australia (/takeoff/au)</a>, or <a href="${TAKEOFF_UK}">UK NRM2 (/takeoff/uk)</a>, or download unlocked Excel sheets from our <a href="/takeoff/templates">Free BoQ Templates Hub</a>. Your first live takeoff is $0 free in 10 hours (no card), then $499/month (US/AU) or £399/month (UK) flat for up to 10 jobs/month, backed by a 100% refund + $100 accuracy penalty guarantee.</p>
`,
};

export default post;
