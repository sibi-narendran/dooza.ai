// Draft 2026-11-22. Facts only from /home/trajan/content/explainer/bmw-heated-seats/sources.md.
// No quotes used.
import { yt } from './helpers';

const VIDEO_ID = 'EPXrrtHPzeU';
const VIDEO_TITLE = 'BMW Charged £15/Month for Heated Seats. Drivers Rebelled.';

const TOPGEAR = 'https://www.topgear.com/car-news/bmw-launches-heated-seat-and-steering-wheel-subscription-service-uk';
const REGISTER = 'https://www.theregister.com/2023/09/09/bmw_car_seats/';
const CARSCOOPS = 'https://www.carscoops.com/2023/09/bmw-has-stopped-its-subscription-service-for-heated-seats-after-widespread-backlash/';
const ENGADGET = 'https://www.engadget.com/bmw-is-dropping-its-controversial-heated-seats-subscription-150725088.html';
const CREW = 'https://crew.dooza.ai/?utm_source=dooza.ai&utm_medium=blog&utm_content=bmw-heated-seats-subscription-backlash';
const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

const post = {
    id: 642,
    title: 'Why BMW Dropped Its Heated Seats Subscription (And the Pricing Lesson)',
    seoTitle: 'Why BMW Dropped Heated Seat Subscriptions (£15/mo)',
    seoDescription: 'BMW charged £15/month in the UK for factory-fitted heated seats in July 2022 and dropped it in September 2023 after backlash. The pricing lesson for SaaS & AI.',
    excerpt: 'In July 2022, BMW charged £15/month in the UK to unlock heated front seats that were already fitted in the car. By September 2023, BMW dropped it after widespread backlash. Here is what happened and the pricing lesson for small businesses.',
    author: 'Dooza Team',
    date: '2026-11-22',
    modifiedDate: '2026-11-22',
    readTime: '4 min read',
    readTimeMinutes: 4,
    category: 'AI News',
    tags: ['BMW', 'Subscriptions', 'Pricing Strategy', 'Small Business', 'AI Agents', 'Dooza Video'],
    image: '/blog/bmw-heated-seats-subscription-backlash.jpg',
    imageAlt: 'Heated leather car seat with a digital padlock and subscription tag',
    slug: 'bmw-heated-seats-subscription-backlash',
    video: {
        name: VIDEO_TITLE,
        description: 'BMW charged £15/month in the UK for factory-fitted heated seats in 2022, then dropped the subscription in 2023 after widespread backlash.',
        thumbnailUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
        uploadDate: '2026-11-13',
    },
    tocData: [
        { id: 'what-bmw-did', label: 'What BMW launched in 2022' },
        { id: 'why-drivers-pushed-back', label: 'Why drivers pushed back' },
        { id: 'when-bmw-dropped-it', label: 'When BMW dropped it' },
        { id: 'pricing-lesson', label: 'The pricing lesson' },
        { id: 'where-dooza-fits', label: 'Where Dooza fits' },
        { id: 'faq', label: 'FAQ' },
    ],
    content: `<p>BMW dropped its heated-seat subscription in September 2023 because too few drivers signed up after widespread backlash against paying monthly for hardware already built into the car (${a(CARSCOOPS, 'Carscoops')}, ${a(ENGADGET, 'Engadget')}). In July 2022, BMW's UK store offered heated front seats as a subscription starting at £15 per month, even though the heating elements were already fitted at the factory (${a(TOPGEAR, 'Top Gear')}, ${a(REGISTER, 'The Register')}). By September 2023, BMW confirmed it was ending the heated-seat subscription and returning seat heating to a factory option (${a(ENGADGET, 'Engadget')}). The rule for any business: charge for ongoing value, not for locking what the buyer already owns.</p>
<ul>
<li><strong>July 2022:</strong> BMW UK store lists heated front seats at £15/month (${a(TOPGEAR, 'Top Gear')}).</li>
<li><strong>Markets hit:</strong> Sold in the UK, Germany, New Zealand, South Korea, and South Africa (${a(ENGADGET, 'Engadget')}).</li>
<li><strong>September 2023:</strong> BMW stops the heated-seat subscription after low uptake and backlash (${a(CARSCOOPS, 'Carscoops')}, ${a(ENGADGET, 'Engadget')}).</li>
<li><strong>What stayed:</strong> Subscriptions focused on software and service features such as driving assistance and parking (${a(ENGADGET, 'Engadget')}).</li>
</ul>
${yt(VIDEO_ID, VIDEO_TITLE)}
<p class="text-sm text-slate-500">Video: “${VIDEO_TITLE}” by Dooza (@thedooza) on YouTube. <a href="https://www.youtube.com/shorts/${VIDEO_ID}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>.</p>

<h2 id="what-bmw-did">What did BMW launch in July 2022?</h2>
<p>In July 2022, BMW's ConnectedDrive store in the UK began offering heated front seats as an on-demand subscription for £15 per month, alongside similar options in Germany, New Zealand, South Korea, and South Africa (${a(TOPGEAR, 'Top Gear')}, ${a(ENGADGET, 'Engadget')}). The hardware—the heating coils inside the seats—was already installed in the vehicle at the factory, and the subscription simply switched the feature on in software (${a(REGISTER, 'The Register')}).</p>

<h2 id="why-drivers-pushed-back">Why did drivers push back?</h2>
<p>Buyers saw a difference between paying for a new service and paying rent on parts they had already bought with the car. When hardware sits inside a vehicle you own, a monthly paywall feels like a tax rather than an upgrade. Widespread backlash followed across automotive press and owner forums (${a(CARSCOOPS, 'Carscoops')}).</p>

<h2 id="when-bmw-dropped-it">When did BMW drop the subscription?</h2>
<p>In September 2023, BMW board member for sales Pieter Nota told Autocar that uptake was too low and customer acceptance was not high enough, confirming BMW would stop selling heated seats as a subscription (${a(ENGADGET, 'Engadget')}). Heated seats returned to being chosen at the factory when ordering the car, while BMW kept on-demand subscriptions focused on software and service products like driving assistance and parking (${a(ENGADGET, 'Engadget')}).</p>

<h2 id="pricing-lesson">What is the pricing lesson for small businesses and software?</h2>
<p>Charge for new, ongoing work—never lock up what the customer already paid for. When a software or service business puts a paywall in front of basic access or static files a customer already owns, churn spikes. When you charge for continuous execution—new research, live monitoring, or completed deliverables—the value renews every month alongside the bill.</p>

<h2 id="where-dooza-fits">Where Dooza Crew fits</h2>
<p>That same principle shapes how <a href="${CREW}">Dooza Crew</a> (our product) works. Dooza Crew is a hosted team of AI agents that do ongoing research, writing, outreach, and operations work in their own private computer and browser—free to use (install the app and start). Before any agent clicks Send or Pay, it asks you to Approve, Edit, or Reject in chat, so you stay in control of every action.</p>

<h2 id="faq">Frequently Asked Questions</h2>
<p><strong>How much did BMW charge for heated seats?</strong><br>In the UK, BMW listed heated front seats for £15 per month in July 2022 through its ConnectedDrive store (${a(TOPGEAR, 'Top Gear')}).</p>
<p><strong>Why did BMW cancel the heated-seat subscription?</strong><br>BMW stopped the subscription in September 2023 after widespread customer backlash and low uptake, returning heated seats to a factory order option (${a(CARSCOOPS, 'Carscoops')}, ${a(ENGADGET, 'Engadget')}).</p>
<p><strong>Did BMW stop all car subscriptions?</strong><br>No. BMW kept subscriptions focused on software and service features such as driving assistance and parking assistance (${a(ENGADGET, 'Engadget')}).</p>`,
    faqData: [
        {
            question: 'How much did BMW charge for heated seats?',
            answer: 'In the UK, BMW listed heated front seats for £15 per month in July 2022 through its ConnectedDrive store.',
        },
        {
            question: 'Why did BMW cancel the heated-seat subscription?',
            answer: 'BMW stopped the subscription in September 2023 after widespread customer backlash and low uptake, returning heated seats to a factory order option.',
        },
        {
            question: 'Did BMW stop all car subscriptions?',
            answer: 'No. BMW kept subscriptions focused on software and service features such as driving assistance and parking assistance.',
        },
    ],
};

export default post;
