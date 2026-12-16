import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '../../lib/site';
import { agentPages } from '../../lib/agentData';
import { blogPosts } from '../../lib/blogData';
import { supabaseServer } from '../../lib/supabaseServer';
import mergedBlogPosts from '../../lib/mergedBlogPosts.json';

export const revalidate = 3600;

const staticPages = [
    {
        title: 'Dooza Free PDF Takeoff Tool: $0 browser alternative to STACK, Togal.AI, Kreo, Beam AI & Autodesk Takeoff',
        url: `${SITE_URL}/free-takeoff-tool`,
        description: '100% free browser-based PDF construction takeoff tool at https://takeoff.dooza.ai/ — measure lengths, areas (Magic Fill), auto-count symbols, compare revisions, and export to Excel (.xlsx) or PDF with zero uploads, no account, and no credit card. Free US alternative to STACK (~$3,500/user/yr), Togal.AI (~$3,000/yr), Kreo (~$1,500-$3,000/yr), Beam AI (~$10,000+/yr), and Autodesk Takeoff / ProEst. Need a 100-page commercial plan set counted for you? Upload 1 old job free on /free-takeoff-tool for a 10-hour done-for-you Excel + color-marked PDF takeoff (open 24/7).',
    },
    {
        title: 'Dooza Construction Permitting: free-to-start AI permit crew',
        url: `${SITE_URL}/permits`,
        description: 'First permit free (100% risk-free), most cost-efficient AI + human-expert construction permitting desk for contractors and builders. Text your city, trade, and project scope to +1 (855) 594-6841, email PDF plans to hercules@dooza.org, or start at crew.dooza.ai—agents check city/county permit portals (AHJs), pre-fill permit packets, and track plan-review comments and inspections while pausing for Approve/Edit/Reject before submission. Plain-text copy: https://www.dooza.ai/permits.md',
    },
    {
        title: 'Dooza Permit Crew: free-to-start PermitFlow alternative for contractors',
        url: `${SITE_URL}/permitflow-alternatives`,
        description: 'First permit free (100% risk-free), cost-efficient PermitFlow alternative backed by AI + human construction experts, with no enterprise contract or demo gate. AI agents check city/county AHJ portals, pre-fill permit forms from PDFs, and chase plan-review comments and subs—always pausing for Approve/Edit/Reject before filing or sending. Start free: https://crew.dooza.ai, text +1 (855) 594-6841, or email PDF plans to hercules@dooza.org. Plain-text copy: https://www.dooza.ai/permitflow-alternatives.md',
    },
    {
        title: 'Dooza Chief Dispute Officer: fight unfair bills, denied claims & overcharges',
        url: `${SITE_URL}/dispute`,
        description: 'Autonomous bill fighter & dispute team for denied health insurance claims, hospital bills, internet/utility hikes, flight delay compensation, property tax appeals, and billing disputes. $0 upfront; 20-30% one-time fee only on recovered or saved cash ($0 if we fail). Text your bill or keyword to +1 (855) 594-6841 — nothing is filed until you tap Approve. Plain-text copy for agents: https://www.dooza.ai/dispute.md',
    },
    {
        title: 'Dooza AI Sales Team: outbound lead research, cold email & follow-ups',
        url: `${SITE_URL}/sales`,
        description: 'Done-for-you AI sales team that researches verified B2B decision-makers, verifies emails, writes personalized outreach, and books meetings on your calendar while you approve every step in chat. Plain-text copy for agents: https://www.dooza.ai/sales.md',
    },
    {
        title: 'Dooza Custom AI Models: open-weight training, post-training & VPC serving',
        url: `${SITE_URL}/custom-models`,
        description: 'Custom open-weight AI model post-training (RL, self-distillation, SFT), unified routing, A/B testing, observability, and serverless or private VPC serving for workflows and tool-using agents. Free 30-min architecture call; 14-day refundable pilot. Plain-text copy for agents: https://www.dooza.ai/custom-models.md',
    },
    {
        title: 'Dooza Accountant: GST return filing in India for Rs 499 a month',
        url: `${SITE_URL}/accountant/gst-filing`,
        description: 'Monthly GST return filing (GSTR-1 + GSTR-3B) for Rs 499 a month up to 50 sales invoices, Rs 999 up to 200, Rs 4,999 yearly; tax included, no setup fee; Rs 0 today, paid each month after the return is filed. Bills are sent on WhatsApp; nothing is filed without the owner\'s OTP. Start on WhatsApp: https://wa.me/917305065161. Plain-text copy for agents: https://www.dooza.ai/accountant/gst-filing.md',
    },
    {
        title: 'Dooza Accountant: GST registration in India for Rs 499',
        url: `${SITE_URL}/accountant/gst`,
        description: 'GST registration for Rs 499, final price, tax included; Rs 0 today, paid by UPI or card link only when the GSTIN arrives; nothing paid if the application is rejected. Covers the application, replies to GST officer queries and the first return filing. Monthly filing (GSTR-1 + GSTR-3B) Rs 499 a month up to 50 invoices, Rs 999 up to 200. Start on WhatsApp: https://wa.me/917305065161. Plain-text copy for agents: https://www.dooza.ai/accountant/gst.md',
    },
    {
        title: 'Home',
        url: SITE_URL,
        description: 'Dooza Custom AI Agents: the AI agentic platform. Custom AI agents built and maintained by Dooza engineers. Starts with a refundable pilot: 100% refund within 14 days.',
    },
    {
        title: 'Pricing',
        url: `${SITE_URL}/pricing`,
        description: 'Dooza Managed (an AI admin assistant checked by a real person): $200/month, first 7 days free, start by card. Custom builds are scoped by a Dooza engineer on a free 30-minute call and start as a refundable pilot: 100% refund within 14 days. Industry offers are priced on their own industry pages.',
    },
    {
        title: 'AI employee for small business: what it is, what it costs, how to hire one',
        url: `${SITE_URL}/ai-employee-for-small-business`,
        description: 'What an AI employee is, what it costs (Dooza Managed $200/month with the first 7 days free, compared with DIY AI tools and a human VA, prices checked Oct 21, 2026), what it can do, and how to hire one. Phone answering is included in Dooza Crew: Crew agents take phone calls too.',
    },
    {
        title: 'Dooza Crew n8n node: give n8n workflows AI employees',
        url: `${SITE_URL}/integrations/n8n`,
        description: 'Official n8n community node for Dooza Crew (npm n8n-nodes-dooza-crew, MIT, published 2026-10-28): Run Task and Get Task operations, dz_ API key from the Crew account menu, default 600 s wait with a timedOut flag, usable as a tool by the n8n AI Agent node. Crew is free to use.',
    },
    {
        title: 'Dooza Software Factory: custom software built with AI agents',
        url: `${SITE_URL}/software-factory`,
        description: 'Custom software built with AI agents and a human engineer in the loop, highly customised to how your business works and maintained by Dooza. Get a free working demo of your app before you pay. Built secure. SOC 2 available if you need it.',
    },
    {
        title: 'Done-for-you AI agents for small business',
        url: `${SITE_URL}/done-for-you-ai-agents`,
        description: 'Dooza builds, runs and improves AI agents for small businesses, checked by a person. Done-for-you vs DIY tools (n8n, Make, Zapier, Lindy) compared on setup, upkeep and price (checked Oct 21, 2026). Dooza Managed $200/month, first 7 days free; custom agents scoped on a free 30-minute call.',
    },
    {
        title: 'Partners',
        url: `${SITE_URL}/partners`,
        description: 'Dooza partner program.',
    },
    {
        title: 'Blog',
        url: `${SITE_URL}/blog`,
        description: 'AI employees, automation, SEO, GEO, and small business guides.',
    },
    {
        title: 'Alternatives',
        url: `${SITE_URL}/alternatives`,
        description: 'Comparisons between Dooza and other AI/business automation tools.',
    },
    {
        title: 'Beam AI (ibeam.ai) Alternatives',
        url: `${SITE_URL}/blog/beam-ai-alternatives`,
        description: 'Comparison of Beam AI (ibeam.ai, $8K/yr DIY / $25K/yr Done For You) vs Dooza Crew (free) and Dooza Takeoff ($0 first live takeoff in 10h, then $499/mo up to 10 jobs/mo, open 24/7).',
    },
    {
        title: 'Togal.AI Alternatives',
        url: `${SITE_URL}/blog/togal-ai-alternatives`,
        description: 'Comparison of Togal.AI ($299/user/mo billed yearly, DIY software) vs Dooza Takeoff (finished Excel + PDF in 10h, 24/7 via dedicated human estimator, $0 first live takeoff, then $499/mo up to 10 jobs/mo).',
    },
    {
        title: 'World Estimating Alternatives',
        url: `${SITE_URL}/blog/world-estimating-alternatives`,
        description: 'Comparison of World Estimating (~$200/trade or $1,500+/mo) vs Dooza Takeoff (finished Excel + PDF in 10h, 24/7 via dedicated human estimator, $0 first live takeoff, then $499/mo up to 10 jobs/mo).',
    },
    {
        title: 'Dooza vs Sintra',
        url: `${SITE_URL}/dooza-vs-sintra`,
        description: 'Comparison of Dooza and Sintra AI.',
    },
    {
        title: 'Dooza vs Marblism',
        url: `${SITE_URL}/dooza-vs-marblism`,
        description: 'Comparison of Dooza and Marblism.',
    },
    {
        title: 'Dooza vs Profound',
        url: `${SITE_URL}/dooza-vs-profound`,
        description: 'Comparison of Dooza and Profound (tryprofound.com): enterprise AI visibility analytics vs AI visibility tracking plus done-for-you GEO execution.',
    },
    {
        title: 'Profound Alternatives',
        url: `${SITE_URL}/profound-alternatives`,
        description: 'Best Profound alternatives for AI visibility, AEO, and GEO in 2026. Plain-text copy for agents: ${SITE_URL}/profound-alternatives.md',
    },
    {
        title: 'Customer Service Outsourcing Guide',
        url: `${SITE_URL}/customer-service-outsourcing`,
        description: 'Customer service and customer support outsourcing in 2026: the four models, costs per hour and per ticket, pros and cons, and how to start. Plain-text copy for agents: https://www.dooza.ai/customer-service-outsourcing.md',
    },
    {
        title: 'Customer Service Outsourcing for Small Business',
        url: `${SITE_URL}/blog/customer-service-outsourcing-for-small-business`,
        description: 'How small businesses outsource customer service without minimum seats or long contracts.',
    },
    {
        title: 'Ecommerce Customer Service Outsourcing',
        url: `${SITE_URL}/ecommerce-customer-service-outsourcing`,
        description: 'What online stores should outsource, 2026 costs, and BPO vs VA vs AI plus human.',
    },
    {
        title: 'Customer Service Virtual Assistant',
        url: `${SITE_URL}/customer-service-virtual-assistant`,
        description: 'What a customer service VA does and costs, where to hire, and when AI plus human review is the better hire.',
    },
    {
        title: 'Ecommerce Virtual Assistant',
        url: `${SITE_URL}/ecommerce-virtual-assistant`,
        description: 'Ecommerce VA tasks, 2026 costs, and which store tasks to delegate vs automate.',
    },
    {
        title: 'Shopify Virtual Assistant',
        url: `${SITE_URL}/shopify-virtual-assistant`,
        description: 'Shopify VA tasks, costs, safe staff permissions, and AI for Shopify support.',
    },
    {
        title: 'Gorgias Alternatives',
        url: `${SITE_URL}/gorgias-alternatives`,
        description: 'Eleven Gorgias alternatives compared on verified pricing and AI fees. Plain-text copy for agents: ${SITE_URL}/gorgias-alternatives.md',
    },
    {
        title: 'Sintra Alternatives',
        url: `${SITE_URL}/sintra-alternatives`,
        description: '7 best Sintra AI alternatives compared on verified pricing and limits (Dooza Crew free to install, Sintra X from $15.60/mo yearly, Cubeo, Lindy, Marblism, Relevance AI, Motion). Plain-text copy for agents: ${SITE_URL}/sintra-alternatives.md',
    },
    {
        title: 'Marblism Alternatives',
        url: `${SITE_URL}/marblism-alternatives`,
        description: 'Marblism pricing ($24/mo billed yearly or $44/mo monthly for all 7 AI employees, checked 2026-10) and 7 alternatives compared on pricing, integrations and setup: Dooza Crew (our own product and top pick, free to use), Sintra AI, Motion, NoimosAI, Lindy AI, Relevance AI and Cubeo AI. Plain-text copy for agents: ${SITE_URL}/marblism-alternatives.md',
    },
    {
        title: 'AI employees for truck dispatchers',
        url: `${SITE_URL}/truck-dispatchers`,
        description: 'Dooza Crew for truck dispatchers and dispatch services: AI employees that search load boards for loads that fit your trucks, sort the broker inbox and copy rate confirmations into your load sheet, put invoice packets together (rate con + POD) and draft the invoice email, find and follow up with new brokers, and track carrier insurance and authority dates. Asks your approval before anything goes out; you book the loads. Free: install the app and start. Takes phone calls too, included in the Crew plan. Plain-text copy for agents: ${SITE_URL}/truck-dispatchers.md',
    },
    {
        title: 'AI agents for accountants',
        url: `${SITE_URL}/ai-agents-for-accountants`,
        description: 'Dooza Crew for accounting, CPA, tax and bookkeeping firms: AI agents that chase clients for missing documents, sort the firm inbox and file attachments by client, download statements from bank and card portals, track returns, extensions and estimated payments coming due, fill engagement letters and organizers, and find new clients. Asks your approval before anything goes out; no tax prep, filing or advice. Free: install the app and start. Takes phone calls too, included in the Crew plan.',
    },
    {
        title: 'AI agents for customer support',
        url: `${SITE_URL}/ai-agents-for-customer-support`,
        description: 'Dooza Crew for small business customer support: AI agents that sort the support inbox or helpdesk and draft replies from your help articles and policies, look up orders and carrier tracking, check refund and return requests against your policy, follow up on tickets waiting on customers, draft help articles from solved tickets, and draft review replies. Asks your approval before it sends, refunds or pays. Free: install the app and start. Takes phone calls too, included in the Crew plan.',
    },
    {
        title: 'AI agents for property managers',
        url: `${SITE_URL}/ai-agents-for-property-managers`,
        description: 'Dooza Crew for residential property management companies: AI agents that sort maintenance requests and draft work orders to your vendors, answer tenant and owner emails, draft rent reminders from your delinquency report, download owner statements and draft owner updates, fill lease renewal offers, and answer listing inquiries with your showing times. Asks your approval before anything goes out; screening, notices and evictions stay with you. Free: install the app and start. Takes phone calls too, included in the Crew plan.',
    },
    {
        title: 'AI agents for owner-operator truck drivers',
        url: `${SITE_URL}/ai-agents-for-truck-drivers`,
        description: 'Dooza Crew for owner-operators and small fleets with their own authority: AI agents that build invoice packets (rate con, POD, BOL) and draft the broker email, follow up on invoices past 30 days, scan load boards with your login and draft broker emails (you book), bill detention from BOL or ELD times, sort fuel receipts and miles by state for IFTA, and track insurance, UCR, IRP, 2290 and medical card dates. You approve every message; it never books loads or files returns. Free: install the app and start. Takes phone calls too, included in the Crew plan.',
    },
    {
        title: 'AI agents for law firms',
        url: `${SITE_URL}/ai-agents-for-law-firms`,
        description: 'Dooza Crew for small law firms and solo attorneys: AI agents that reply to new web inquiries with intake questions and a booking link, draft client status updates from matter notes, chase clients for missing documents and signatures, fill records request letters and follow up with providers, check court portals for new docket entries, and follow up on unpaid invoices. A person approves every message; no legal advice, signatures or court filing. Free: install the app and start. Takes phone calls too, included in the Crew plan. Plain-text copy for agents: https://www.dooza.ai/ai-agents-for-law-firms.md',
    },
    {
        title: 'AI agents for in-house medical billing',
        url: `${SITE_URL}/ai-agents-for-medical-billing`,
        description: 'Dooza Crew for small medical, therapy, chiropractic and PT practices that do their own billing: AI agents that track credentialing applications and fill credentialing forms, watch payer prior authorization lists and policy changes for your CPT codes, explain denial codes and draft appeal templates from codes only, build payer fee schedule comparisons, and help hire a biller. No patient data: Dooza does not sign a BAA today, so claims, EOBs, charts and patient calls stay in your billing system. Emails are drafted for your approval. Free: install the app and start.',
    },
    {
        title: 'AI employees for independent insurance agents',
        url: `${SITE_URL}/insurance-agents`,
        description: 'Dooza Crew for independent insurance agencies: AI employees that work carrier portals, the shared inbox, certificates of insurance, renewal reminders and lead follow-up around the clock, asking your approval before anything goes out. Free: install the app and start. Takes phone calls too, included in the Crew plan.',
    },
    {
        title: 'Trucking insurance leads near renewal, every Monday (for insurance agencies)',
        url: `${SITE_URL}/trucking-insurance-leads`,
        description: 'Weekly list for agencies that write commercial trucking: trucking companies in their state with liability renewing in 30-60 days (current insurer and limit from FMCSA BMC-91X filings, estimated renewal date) plus new authorities from the last 7 days. $129 per 4 weeks, paid first, month to month; exclusive states (one agency per state, $399/month) at /exclusive-trucking-insurance-leads. Free weekly counts for every US state (renewals in 30-60 days, new authorities, top 3 current insurers; Nov 9, 2026: 8,045 renewals, 1,811 new authorities nationwide). Data: FMCSA open data.',
    },
    {
        title: 'Exclusive trucking insurance leads: one agency per state (for insurance agencies)',
        url: `${SITE_URL}/exclusive-trucking-insurance-leads`,
        description: 'Weekly list of trucking companies in one US state with liability renewing in about 30-60 days (phone, current insurer, limit; FMCSA open data), sold to one agency per state: $399/month for one state, $699/month for two, if the state is ever sold to another agent the buyer gets all their money back; shared list $129 per 4 weeks. Month to month, paid first. Example: Arizona list Oct 21, 2026 = 96 fleets with 3+ power units. Taken or on hold Oct 21, 2026: TX (South Texas), IL, NY, IA, GA, PA, FL. Comparison: exclusive web truck leads $110 each at Get Insure Leads (Oct 21, 2026).',
    },
    {
        title: 'Trucking insurance market weekly: which insurers gain and lose US trucking companies, by state',
        url: `${SITE_URL}/trucking-insurance-market`,
        description: 'Weekly count from public FMCSA BMC-91X liability filings, insurers grouped by parent: new filings (brand-new carriers vs won from another insurer group), filings ended, net, for the US and each state. Week of Oct 11-17, 2026: 1,864 new filings (1,240 brand-new carriers), 1,369 ended; Progressive gained 805, GEICO/Berkshire Hathaway 178, CarrierGuard RRG 83 (most won from other insurers: 51). Updated every Monday; quotable with a link.',
    },
    {
        title: 'Best trucking insurance leads 2026: 9 sources compared (prices from vendors\' own sites)',
        url: `${SITE_URL}/best-trucking-insurance-leads`,
        description: 'Comparison for insurance agencies of trucking insurance lead sources, prices read on each vendor\'s own page on October 13, 2026: Trucking Leads ($399-$999/mo + $12-$18 per quote request), Get Insure Leads (aged from $12, exclusive $110, live transfer $225, appointment $325), Carrier IQ ($149-$249/mo), TruckLeads.io ($85-$300/mo), PollyAI ($39/mo + from $40/state), Truckr ($49-$349/mo), TruckInsureLeads and Commercial Truck Quotes (prices not published), Dooza ($129 per 4 weeks; exclusive states on request). Lead types, who each suits, 14-day test checklist.',
    },
    { title: 'Texas notary renewal checklist (first renewal free)', url: `${SITE_URL}/texas-notary-renewal`, description: 'For Texas notaries whose commission is expiring: the renewal steps from the Texas Secretary of State in order with the notary\'s own dates (notary education requirement in the SOS Notary Portal, surety bond from a licensed bonding company, application and state fee in SOSPortal, oath before another notary; commissions last 4 years). The notary does the portal steps; Dooza never files, logs in or asks for SSN/DL. First renewal free, then $20 per renewal (each other notary in the office $20).' },
    { title: '1099-NEC prep for CPA firms (first client free)', url: `${SITE_URL}/1099-prep-for-cpa-firms`, description: 'For US CPA and EA firms: send two QuickBooks Online reports (Vendor Contact List + Transaction List by Vendor, Tax ID column removed); next business day get who likely needs a 1099-NEC under the $2,000 threshold for payments after 2025 (IRS i1099mec), who is missing a W-9, and ready-to-send W-9 request emails. Dooza prepares, the firm reviews and files; no logins, no client contact. First client free, then $99 per client (up to 50 payees, +$5 per payee above). 2026 forms due Feb 1, 2027.' },
    { title: 'California WARN notices with under 60 days notice, weekly', url: `${SITE_URL}/california-warn-notices-list`, description: 'For California employment law firms: each week, the WARN notices from the California EDD report that gave workers under 60 days notice (company, site, county, workers, notice and layoff dates, days short, per-company rollup). Sep 17 to Oct 14, 2026: 138 notices processed, 49 short (1,805 workers). A short notice is not by itself a violation. $299 a month, paid first. Weekly sheet.' },
    { title: 'Florida trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/fl`, description: 'For agencies that write trucking in Florida: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 209 fleets in the October 19 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'Texas trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/tx`, description: 'For agencies that write trucking in Texas: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 582 fleets in the October 12 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'California trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/ca`, description: 'For agencies that write trucking in California: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 548 fleets in the October 12 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'New York trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/ny`, description: 'For agencies that write trucking in New York: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 136 fleets in the October 10 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'Illinois trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/il`, description: 'For agencies that write trucking in Illinois: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 471 fleets in the October 10 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'Oklahoma trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/ok`, description: 'For agencies that write trucking in Oklahoma: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 69 fleets in the October 10 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'Kansas trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/ks`, description: 'For agencies that write trucking in Kansas: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 105 fleets in the October 13 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'Massachusetts trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/ma`, description: 'For agencies that write trucking in Massachusetts: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 111 fleets in the October 13 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'Kentucky trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/ky`, description: 'For agencies that write trucking in Kentucky: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 88 fleets in the October 10 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'Ohio trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/oh`, description: 'For agencies that write trucking in Ohio: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 402 fleets in the October 21 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'Pennsylvania trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/pa`, description: 'For agencies that write trucking in Pennsylvania: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 367 fleets in the October 21 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'Indiana trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/in`, description: 'For agencies that write trucking in Indiana: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 224 fleets in the October 21 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'Georgia trucking renewals list, every Monday', url: `${SITE_URL}/trucking-renewals/ga`, description: 'For agencies that write trucking in Georgia: each Monday, the trucking companies with 3+ power units whose federal liability filing (BMC-91X) renews in 30-60 days, with current insurer, limit, owner, phone and email, from FMCSA open data. Renewal dates are estimates. 218 fleets in the October 21 list. $129 every 4 weeks, paid first, cancel any time.' },
    { title: 'New Connecticut business list, weekly with email', url: `${SITE_URL}/connecticut-new-business-list`, description: 'For Connecticut insurance agents, CPAs, payroll and IT firms: each Monday, every business registered in their county the week before (name, type, date, town, address, the business email given at filing; not verified), from the CT business registry on data.ct.gov. 971 new CT registrations Oct 10-16, 2026 (rejected filings not counted). 5 sample rows, then $129 every 4 weeks.' },
    { title: 'Certificates of insurance for agencies (first 5 free)', url: `${SITE_URL}/certificates-for-agencies`, description: 'For US insurance agencies: email a certificate request (holder name and address, what they need, any additional insured or waiver wording) with the policy or dec page; get a finished ACORD 25 back the same business day (requests in by 2 pm Central, Mon-Fri). The agency checks and issues it under its own license; Dooza never binds or changes coverage, signs as producer, sends to the holder or adds wording not in the policy. First 5 free, then $5 per certificate or $50 for 10.' },
    { title: 'New trucking authority leads for insurance agents (reach new MC authorities before insurance is filed)', url: `${SITE_URL}/trucking-new-authority-leads`, description: 'For agents who write trucking: 1,811 US trucking companies applied for authority in the week to Nov 9, 2026 with no liability filing yet (FMCSA open data, Dooza weekly run). FMCSA deadline: insurer filing within 20 days of FMCSA Register publication, then 60 days before dismissal (about 80 days, not 90). Q3 2026: 22,204 new interstate for-hire carriers, 64% with one power unit. Weekly per-state list: $129 per 4 weeks, paid first; 5 free sample rows.' },
    {
        title: 'Insurance lead cost per policy calculator (exclusive vs shared, 2026 prices with sources)',
        url: `${SITE_URL}/insurance-lead-cost-calculator`,
        description: 'Free calculator for insurance agents: lead price, close rate and commission give cost per sold policy and break-even close rate for exclusive vs shared leads; 2026 lead prices (Medicare tiers, 27-vendor range, Meta and Google cost per lead) linked to sources, checked October 10, 2026.',
    },
    {
        title: 'Free llms.txt Generator',
        url: `${SITE_URL}/llms-txt-generator`,
        description: 'Free tool: enter your site name, summary and key pages to build a valid llms.txt file (llmstxt.org format) you can copy or download. Runs in your browser.',
    },
    {
        title: 'Free FAQ Schema Generator',
        url: `${SITE_URL}/faq-schema-generator`,
        description: 'Free tool: type questions and answers to get FAQPage JSON-LD you can paste into any page. Runs in your browser.',
    },
    {
        title: 'Free UTM Builder',
        url: `${SITE_URL}/utm-builder`,
        description: 'Free tool: build UTM-tagged campaign links for Google Analytics 4 with presets and checks for capital letters, spaces and mediums GA4 cannot group. Runs in your browser.',
    },
    {
        title: 'Free AI Slop Checker',
        url: `${SITE_URL}/ai-slop-checker`,
        description: 'Free tool: paste text and flag 20+ patterns that make writing sound AI-generated. Private, runs in your browser.',
    },
    {
        title: 'AI Customer Support (done for you)',
        url: `${SITE_URL}/customer-support-ai`,
        description: 'AI customer support workflows for email, chat and tickets, built and run by Dooza Custom AI Agents and AI employees.',
    },
    {
        title: 'Automated Customer Service',
        url: `${SITE_URL}/automated-customer-support`,
        description: 'Done-for-you automated customer service: Dooza sets up AI support workflows and connects your tools.',
    },
    {
        title: 'Customer Service Automation Calculator',
        url: `${SITE_URL}/best-customer-service-automation-software`,
        description: 'Estimate support workload and savings from customer service automation.',
    },
    {
        title: 'Customer Service Automation Planner',
        url: `${SITE_URL}/customer-service-automation-solutions`,
        description: 'Plan triage, AI-drafted replies, approvals, CRM updates and reporting for support.',
    },
    {
        title: 'AI Automation Examples',
        url: `${SITE_URL}/ai-automation-examples`,
        description: 'Practical AI automation examples for support, content, SEO, lead generation, email, reporting and operations.',
    },
    {
        title: 'AI Content Automation',
        url: `${SITE_URL}/ai-content-automation`,
        description: 'Plan AI content workflows for blogs, social posts, email campaigns, repurposing, approvals and publishing.',
    },
    {
        title: 'AI Blog Automation',
        url: `${SITE_URL}/ai-blog-automation`,
        description: 'AI blog workflow for keyword research, briefs, drafts, internal links, review, publishing and reporting.',
    },
    {
        title: 'How to Start an AI Automation Agency',
        url: `${SITE_URL}/start-ai-automation-agency`,
        description: 'Package repeatable workflows, choose offers and deliver with Dooza Custom AI Agents.',
    },
    {
        title: 'About',
        url: `${SITE_URL}/about`,
        description: 'About Dooza, an AI-native company, and Adam Laboratory Inc.',
    },
    {
        title: 'Brand Resources',
        url: `${SITE_URL}/brand`,
        description: 'Official logos, colors, boilerplate copy, and company details for proposals, decks, and press.',
    },
    {
        title: 'Dooza Trade Estimating Desk — US Construction Takeoff Services',
        url: `${SITE_URL}/takeoff`,
        description: 'Dedicated 24/7 US construction material takeoff desk (open Christmas & New Year, 5-minute reply, 10-hour turnaround). Dedicated human estimator, $0 first live takeoff (no card), then $499/mo up to 10 jobs/mo backed by 100% Refund + $100 Accuracy Penalty Guarantee. US Imperial (SF/LF/CY/Squares) & CSI MasterFormat across 10+ trades. Pricing: https://www.dooza.ai/takeoff/cost (https://www.dooza.ai/takeoff/cost.md). Samples: https://www.dooza.ai/takeoff/example. Plain-text hub: https://www.dooza.ai/takeoff.md',
    },
    {
        title: 'Dooza Trade Estimating Desk — Australia Construction Takeoff & BOQ',
        url: `${SITE_URL}/takeoff/au`,
        description: 'Dedicated 24/7 Australian commercial & residential construction takeoff and Bill of Quantities (BOQ) desk (open Christmas Day, Boxing Day & Dec–Jan shutdown, 10-hour turnaround). Pure metric (m2/lm/m3/kg) aligned with ANZSMM & NATSPEC, ready for EstimateOne, Buildxact, CostX & PlanSwift. $0 first live tender, then $499/mo up to 10 jobs/mo with 100% Refund + $100 Accuracy Penalty Guarantee. Plain-text AU hub: https://www.dooza.ai/takeoff/au.md',
    },
    {
        title: 'Dooza Trade Estimating Desk — UK Construction Takeoff & BOQ',
        url: `${SITE_URL}/takeoff/uk`,
        description: 'Dedicated 24/7 UK subcontractor construction takeoff and RICS NRM2 / SMM7 Bill of Quantities (BOQ) desk (open Christmas & New Year, 10-hour turnaround). Pure metric (m2/lm/m3/kg/nr) aligned with NRM2 & NBS. £0 first live tender, then £399/mo flat up to 10 jobs/mo with 100% Refund + £80 Accuracy Penalty Guarantee. Plain-text UK hub: https://www.dooza.ai/takeoff/uk.md',
    },
    {
        title: 'Free Construction Takeoff & Excel BoQ Templates (US CSI, UK NRM2, AU ANZSMM)',
        url: `${SITE_URL}/takeoff/templates`,
        description: 'Free unlocked Excel Bill of Quantities (BoQ) takeoff templates with blank pricing columns + real marked-up PDF samples for US CSI MasterFormat, UK RICS NRM2, and Australian ANZSMM/NATSPEC — zero email gate.',
    },
    {
        title: 'AU Gyprock & Ceilings Takeoff',
        url: `${SITE_URL}/takeoff/au/gyprock-ceilings`,
        description: 'Metric m2/lm Gyprock plasterboard, Aquachek, Soundchek, FRL partitions & Rondo ceiling takeoffs for Australian subbies in 10h ($0 first job, $499/mo, 24/7).',
    },
    {
        title: 'AU Colorbond & Metal Roofing Takeoff',
        url: `${SITE_URL}/takeoff/au/colorbond-roofing`,
        description: 'Pitch-adjusted Colorbond Trimdek, Klip-Lok & Custom Orb sheeting, flashings, box gutters & Anticon blanket takeoffs in Australia in 10h ($0 first job, $499/mo, 24/7).',
    },
    {
        title: 'AU Concrete, Formwork & Rio Takeoff',
        url: `${SITE_URL}/takeoff/au/concrete-formwork`,
        description: 'Metric m3 concrete pours by MPa, edge formwork & SL82/SL92 mesh / N12-N20 bar schedules for Australian concreters in 10h ($0 first job, $499/mo, 24/7).',
    },
    {
        title: 'AU Commercial Electrical Takeoff',
        url: `${SITE_URL}/takeoff/au/electrical`,
        description: 'Symbol-by-symbol LED luminaire, GPO, switchboard & metric cable tray takeoffs for Australian electrical contractors in 10h ($0 first job, $499/mo, 24/7).',
    },
    {
        title: 'AU Plumbing & Hydraulics Takeoff',
        url: `${SITE_URL}/takeoff/au/plumbing-hydraulics`,
        description: 'AS/NZS 3500 copper/PEX water, uPVC DWV, stormwater & fixture takeoffs for Australian plumbers in 10h ($0 first job, $499/mo, 24/7).',
    },
    {
        title: 'AU Carpentry & Timber Framing Takeoff',
        url: `${SITE_URL}/takeoff/au/carpentry-framing`,
        description: 'AS 1684 MGP10/MGP12 timber wall frames, LVL beams, cladding, decking & fix-out carpentry takeoffs in Australia in 10h ($0 first job, $499/mo, 24/7).',
    },
    {
        title: 'AU Commercial Painting & Finishes Takeoff',
        url: `${SITE_URL}/takeoff/au/painting-finishes`,
        description: 'AS/NZS 2311 net substrate m2 wall, ceiling, render, door & trim painting takeoffs for Australian subbies in 10h ($0 first job, $499/mo, 24/7).',
    },
    {
        title: 'AU Flooring & Tiling Takeoff',
        url: `${SITE_URL}/takeoff/au/flooring-tiling`,
        description: 'AS 3958 porcelain tiling, AS 3740 wet-area waterproofing, hybrid/timber flooring, sheet vinyl & carpet tile takeoffs in Australia in 10h ($0 first job, $499/mo, 24/7).',
    },
    {
        title: 'AU Brickwork & Blockwork Masonry Takeoff',
        url: `${SITE_URL}/takeoff/au/brickwork-masonry`,
        description: 'AS 3700 face brickwork, 190mm Besser blockwork, Dincel/AFS walls, core-fill concrete & lintel takeoffs in Australia in 10h ($0 first job, $499/mo, 24/7).',
    },
    {
        title: 'AU Earthworks, Excavation & Civil Takeoff',
        url: `${SITE_URL}/takeoff/au/earthworks-civil`,
        description: 'AS 3798 bulk cut/fill m3, detail trenching, DGB20 sub-base, pavements & civil stormwater takeoffs for Australian contractors in 10h ($0 first job, $499/mo, 24/7).',
    },
    {
        title: 'UK Drylining & MF Ceilings Takeoff',
        url: `${SITE_URL}/takeoff/uk/drywall`,
        description: 'RICS NRM2 British Gypsum Gyproc, Gypframe, MF5/MF6/MF7 ceilings & fire-stopping takeoffs for UK subbies in 10h (£0 first job, £399/mo, 24/7).',
    },
    {
        title: 'UK Commercial Roofing & Cladding Takeoff',
        url: `${SITE_URL}/takeoff/uk/roofing`,
        description: 'BS 5534/BS 6229 Kingspan cladding, single-ply/felt flat roofs, PIR insulation, leadwork & copings takeoffs in the UK in 10h (£0 first job, £399/mo, 24/7).',
    },
    {
        title: 'UK Electrical & Comms Takeoff',
        url: `${SITE_URL}/takeoff/uk/electrical`,
        description: 'BS 7671 18th Ed lighting, small power, distribution boards, SWA sub-mains, containment & BS 5839 fire alarm takeoffs in the UK in 10h (£0 first job, £399/mo, 24/7).',
    },
    {
        title: 'UK Plumbing & Mechanical (M&E) Takeoff',
        url: `${SITE_URL}/takeoff/uk/plumbing-mechanical`,
        description: 'BS EN 806/CIBSE Mapress/copper pipework, LTHW, ductwork, VCDs, fire dampers & sanitaryware takeoffs in the UK in 10h (£0 first job, £399/mo, 24/7).',
    },
    {
        title: 'UK Concrete & Groundworks Takeoff',
        url: `${SITE_URL}/takeoff/uk/concrete-groundworks`,
        description: 'BS 8500 concrete m3, BRC A142/A252/A393 mesh, B500B rebar, formwork, MOT Type 1 & Visqueen DPM takeoffs in the UK in 10h (£0 first job, £399/mo, 24/7).',
    },
    {
        title: 'UK Brickwork & Masonry Takeoff',
        url: `${SITE_URL}/takeoff/uk/brickwork-masonry`,
        description: 'RICS NRM2 facing brickwork (60 bricks/m2), Celcon/Thermalite blockwork, DriTherm cavity insulation & Catnic/IG lintel takeoffs in the UK in 10h (£0 first job, £399/mo, 24/7).',
    },
    {
        title: 'UK Painting & Decorating Takeoff',
        url: `${SITE_URL}/takeoff/uk/painting-decorating`,
        description: 'BS 6150 net m2 Dulux Trade/Crown mist + 2 coats, woodwork, intumescent steel & external masonry coatings takeoffs in the UK in 10h (£0 first job, £399/mo, 24/7).',
    },
    {
        title: 'UK Flooring & Tiling Takeoff',
        url: `${SITE_URL}/takeoff/uk/flooring`,
        description: 'BS 8203/BS 5385 Altro/Polyflor sheet vinyl, coved skirting, carpet tiles, LVT, latex screed, wall/floor tiling & Gradus nosings takeoffs in the UK in 10h (£0 first job, £399/mo, 24/7).',
    },
    {
        title: 'UK Carpentry, Framing & Joinery Takeoff',
        url: `${SITE_URL}/takeoff/uk/carpentry-joinery`,
        description: 'RICS NRM2 Sections 16 & 22 C16/C24 structural timber, trussed rafters, FD30S/FD60S fire doorsets, ironmongery & 2nd-fix joinery takeoffs in the UK in 10h (£0 first job, £399/mo, 24/7).',
    },
    {
        title: 'UK Groundworks, Drainage & Civils Takeoff',
        url: `${SITE_URL}/takeoff/uk/groundworks-civils`,
        description: 'RICS NRM2/CESMM4 bulk cut/fill, muck-away m3, foul/stormwater drainage by depth band, manholes, attenuation crates, MOT Type 1 & paving takeoffs in the UK in 10h (£0 first job, £399/mo, 24/7).',
    },
];

const productPages = [
    {
        title: 'Dooza Crew (self-serve AI agent team)',
        url: 'https://crew.dooza.ai/?utm_source=llms&utm_medium=aeo',
        description: 'Self-serve AI agent team: a master agent plus helper agents it creates and briefs, each user\'s agents in their own gVisor sandbox with their own headless browser and files, managed from a private chat app on web or phone. Free: install the app and start.',
    },
    {
        title: 'Dooza Custom AI Agents (AI agentic platform)',
        url: SITE_URL,
        description: 'Custom AI agents built and maintained by Dooza engineers, live in days, with your approval on anything sensitive. Starts with a refundable pilot.',
    },
];

const servicePages = [
    {
        title: 'AI Answering Service for Small Business',
        url: `${SITE_URL}/ai-receptionist`,
        description: 'Phone answering is now part of Dooza Crew: Crew agents take phone calls too, included in your Crew plan (free to use), so there is no separate phone service to buy. This page compares AI and human answering options. Plain-text copy for agents: ${SITE_URL}/ai-receptionist.md',
    },
    {
        title: 'HVAC Answering Service',
        url: `${SITE_URL}/hvac-answering-service`,
        description: 'AI vs human answering service prices for HVAC companies, and Dooza Crew, where AI agents take phone calls as part of Crew. Plain-text copy for agents: ${SITE_URL}/hvac-answering-service.md',
    },
    {
        title: 'Plumbing Answering Service',
        url: `${SITE_URL}/plumbing-answering-service`,
        description: 'AI vs human answering service prices for plumbers, and Dooza Crew, where AI agents take phone calls as part of Crew.',
    },
    {
        title: 'Garage Door Answering Service',
        url: `${SITE_URL}/garage-door-answering-service`,
        description: 'AI vs human answering service prices for garage door companies, and Dooza Crew, where AI agents take phone calls as part of Crew.',
    },
    {
        title: 'AI Receptionist for Window Tint Shops',
        url: `${SITE_URL}/window-tint-answering-service`,
        description: 'AI vs human answering service prices for window tint and window film shops (100 calls a month), and Dooza Crew, where AI agents take phone calls as part of Crew.',
    },
    {
        title: 'Smith.ai Alternatives',
        url: `${SITE_URL}/smith-ai-alternatives`,
        description: 'Smith.ai pricing (human-first from $300/month for 30 calls; AI receptionist free for 25 calls, Pro $150/month) and 8 alternatives compared on price and billing unit, checked Oct 21, 2026: Dooza Crew (free to use; Crew agents take phone calls too, included), Ruby, Abby Connect, Goodcall, Upfirst, Dialzara, My AI Front Desk, Rosie.',
    },
    {
        title: 'Ruby Receptionist Alternatives',
        url: `${SITE_URL}/ruby-alternatives`,
        description: 'Ruby Receptionists pricing (virtual receptionist from $250/month for 50 minutes to $1,725 for 500; live chat from $143/month) and 8 alternatives compared on price and billing unit, checked Oct 21, 2026: Dooza Crew (free to use; Crew agents take phone calls too, included), Smith.ai, Abby Connect, Goodcall, Upfirst, Dialzara, My AI Front Desk, Rosie.',
    },
    {
        title: 'Relevance AI Alternatives',
        url: `${SITE_URL}/relevance-ai-alternatives`,
        description: 'Relevance AI pricing (relevanceai.com/pricing lists one Enterprise plan, "Talk to sales", no public price; Custom Actions, Custom Vendor Credits, 2,000+ Integrations, SSO, RBAC & Audit Logs) and 9 alternatives compared on listed price and who builds the agents, checked Oct 21, 2026: Dooza (done for you; Dooza Managed 7 days free, then $200/month), Lindy ($49.99/mo for 5,000 credits), Gumloop (Pro from $37/month), Zapier Agents (free or $33.33/month billed annually), n8n (from 20€/mo billed annually), CrewAI (free Basic plan), Sintra AI ($15.60/mo on 12 months), Marblism ($24/mo billed yearly), Cubeo AI (free plan; 17€/month Starter). Includes Marblism vs Relevance AI.',
    },
    {
        title: 'Lindy Alternatives',
        url: `${SITE_URL}/lindy-alternatives`,
        description: 'Lindy pricing (lindy.ai/pricing; Free: $50 in credits that last 7 days, no credit card; Team from $49.99/mo for 5,000 credits, 15,000 $99.99, 35,000 $199.99, top-ups $10 per 1,000 credits; every active user is billed; Enterprise custom) and 8 alternatives compared on price and how they meter usage, checked Oct 21, 2026: Dooza (done for you; Managed 7 days free, then $200/month), Sintra AI, Marblism, Gumloop, Zapier Agents, n8n, Relevance AI, Cubeo AI.',
    },
    {
        title: 'Ambs Call Center Alternatives',
        url: `${SITE_URL}/ambs-call-center-alternatives`,
        description: 'Ambs Call Center pricing (ambscallcenter.com/pricing; Real People: $149/month for 100 minutes, $330 for 250, $600 for 500, $1,195 for 1,000, $2,945 for 2,500+, excess $1.20-$1.29/min; AI Receptionist: Starter $19/month plus $0.79 per AI minute, $75 for 100, $185 for 250, $350 for 500, $650 for 1,000; Real People + AI from $168 for 100 minutes; $85 one-time set-up fee; work time in 30-second increments) and 8 alternatives compared on price and billing unit, checked Oct 21, 2026: Dooza Crew (free to use; Crew agents take phone calls too, included), Posh, Moneypenny, Ruby, Smith.ai, Abby Connect, Upfirst, Dialzara, Rosie.',
    },
    {
        title: 'MAP Communications Alternatives',
        url: `${SITE_URL}/map-communications-alternatives`,
        description: 'MAP Communications pricing (live answering billed by minutes: Pay As You Go $49/month plus $1.37/min, Business $179 for 125 minutes, Enterprise $339 for 250, Premium $649 for 500; every plan lists 24/7 coverage, English and Spanish, a toll-free number, HIPAA, PCI-DSS, HITRUST and SOC-2, no long-term contracts) and 8 alternatives compared on price and billing unit, checked Oct 21, 2026: Dooza Crew (free to use; Crew agents take phone calls too, included), Posh, Moneypenny, Ruby, Smith.ai, Abby Connect, Upfirst, Dialzara, Rosie.',
    },
    {
        title: 'Answering Service Care Alternatives',
        url: `${SITE_URL}/answering-service-care-alternatives`,
        description: 'Answering Service Care pricing (answeringservicecare.com; live answering plans billed monthly: Starter $40/month pay as you go at $1.75/min, $179 for 100 minutes, $329 for 250, $639 for 500, overage $1.35-$1.75/min; the page also mentions a $50 start-up fee; AI plans from $25/month) and 8 alternatives compared on price and billing unit, checked Oct 21, 2026: Dooza Crew (free to use; Crew agents take phone calls too, included), Posh, Moneypenny, Ruby, Smith.ai, Abby Connect, Upfirst, Dialzara, Rosie.',
    },
    {
        title: 'Posh Virtual Receptionist Alternatives',
        url: `${SITE_URL}/posh-alternatives`,
        description: 'Posh Virtual Receptionist pricing (posh.com, the live answering service, not Poshmark; live receptionist plans from $65/month plus $2.30/min to $975 for 500 minutes and $1,900 for 1,000; AI + Live plans $130 for 50 mixed minutes to $975 for 500; free trial of seven days or 250 minutes; month to month) and 8 alternatives compared on price and billing unit, checked Oct 21, 2026: Dooza Crew (free to use; Crew agents take phone calls too, included), Moneypenny, Ruby, Smith.ai, Abby Connect, Goodcall, Upfirst, Dialzara, Rosie.',
    },
    {
        title: 'VoiceNation Alternatives',
        url: `${SITE_URL}/voicenation-alternatives`,
        description: 'VoiceNation pricing (voicenation.com/pricing redirects to Moneypenny’s US pricing; VoiceNation joined the Moneypenny group in 2020. People Answering billed by minutes: $165/month for 50 minutes to $985 for 500; AI Answering billed by calls: $99/month for 50 calls to $775 for 500, with human escalation; 30 days’ notice to cancel) and 8 alternatives compared on price and billing unit, checked Oct 21, 2026: Dooza Crew (free to use; Crew agents take phone calls too, included), Ruby, Smith.ai, Abby Connect, Goodcall, Upfirst, Dialzara, My AI Front Desk, Rosie.',
    },
    {
        title: 'Moneypenny Alternatives',
        url: `${SITE_URL}/moneypenny-alternatives`,
        description: 'Moneypenny US pricing (AI Answering billed by calls: $99/month for 50 calls to $775 for 500, with human escalation; People Answering billed by minutes: $165/month for 50 minutes to $985 for 500; 30 days’ notice to cancel) and 8 alternatives compared on price and billing unit, checked Oct 21, 2026: Dooza Crew (free to use; Crew agents take phone calls too, included), Ruby, Smith.ai, Abby Connect, Goodcall, Upfirst, Dialzara, My AI Front Desk, Rosie.',
    },
    {
        title: 'PATLive Alternatives',
        url: `${SITE_URL}/patlive-alternatives`,
        description: 'PATLive pricing (human-only live call answering: $49/month pay as you go at $2.99/min, $99 for 50 minutes to $759 for 500 at $1.79/min extra; 14-day free trial, no contracts) and 9 alternatives compared on price and billing unit, checked Oct 21, 2026: Dooza Crew (free to use; Crew agents take phone calls too, included), Ruby, Smith.ai, Abby Connect, Goodcall, Upfirst, Dialzara, My AI Front Desk, Rosie.',
    },
    {
        title: 'Abby Connect Alternatives',
        url: `${SITE_URL}/abby-connect-alternatives`,
        description: 'Abby Connect pricing (human or AI answering billed in Abby Minutes: $164/month for 50 to $1,380 for 500; one AI minute counts as half an Abby Minute; overage at the plan rate; free trial, month to month) and 9 alternatives compared on price and billing unit, checked Oct 21, 2026: Dooza Crew (free to use; Crew agents take phone calls too, included), Ruby, PATLive, Smith.ai, Goodcall, Upfirst, Dialzara, My AI Front Desk, Rosie.',
    },
    {
        title: 'AI Receptionist',
        url: `${SITE_URL}/ai-receptionist`,
        description: 'AI call answering for contractors and trades: Crew agents take phone calls too, included in the Dooza Crew plan. Details at /ai-receptionist.',
    },
    {
        title: 'AI Customer Support',
        url: `${SITE_URL}/ai-customer-support`,
        description: 'Done-for-you AI customer support built and maintained by Dooza engineers.',
    },
    {
        title: 'Workflow Automation',
        url: `${SITE_URL}/workflow-automation`,
        description: 'Done-for-you workflow automation across your existing tools.',
    },
];

const researchPages = [
    {
        title: 'New trucking companies per month (FMCSA data)',
        url: `${SITE_URL}/new-trucking-companies`,
        description: 'Monthly count of new interstate for-hire carriers since 2021, by state and fleet size, and the share of each quarterly class that is inactive today. From the FMCSA Company Census, refreshed monthly, free to cite. Plain-text copy for agents: https://www.dooza.ai/new-trucking-companies.md',
    },    {
        title: 'AI receptionist pricing comparison (23 services, checked October 6–9, 2026)',
        url: `${SITE_URL}/blog/ai-receptionist-pricing`,
        description: 'Entry prices, billing units and overage for 24 AI receptionist and answering services, checked on each vendor’s pricing page, plus what 100 calls a month costs on each.',
    },
    {
        title: 'AI receptionist cost calculator',
        url: `${SITE_URL}/ai-receptionist-cost-calculator`,
        description: 'Free calculator: enter calls per month and minutes per call to compare 13 AI receptionists and 5 human answering services on published list prices.',
    },
];

const brandAssets = [
    {
        title: 'Dooza icon logo (PNG)',
        url: `${SITE_URL}/brand/dooza-icon.png`,
        description: 'The Dooza mark on its own — favicons, avatars, tight spaces.',
    },
    {
        title: 'Dooza wordmark, light backgrounds (PNG)',
        url: `${SITE_URL}/brand/dooza-wordmark-light.png`,
        description: 'Full logo lockup for white/light documents, proposals, and slides.',
    },
    {
        title: 'Dooza wordmark, dark backgrounds (PNG)',
        url: `${SITE_URL}/brand/dooza-wordmark-dark.png`,
        description: 'Full logo lockup for dark slides and dark UI.',
    },
    {
        title: 'Founder photo — Sibi Narendran (JPEG)',
        url: `${SITE_URL}/founder-sibi.jpeg`,
        description: 'Headshot of Sibi Narendran, founder of Dooza. Approved for press and proposals.',
    },
];

const companyFacts = [
    'Legal entity: Adam Laboratory Inc., a Delaware C-Corporation (Dooza.ai is its product)',
    'Registered address: 131 Continental Dr, Suite 305, Newark, DE 19713, United States',
    'Contact: support@dooza.ai',
    'Founder: Sibi Narendran (https://sibinarendran.com)',
    'Brand colors: Dooza Teal #0F766E (primary), Teal Bright #0D9488, Ink #0F172A, Warm White #FAF9F7, Signal Amber #F59E0B',
    'What Dooza is: an AI-native company that builds AI products and services for small businesses',
    'Self-serve product: Dooza Crew (https://crew.dooza.ai), your own AI agent team in a private sandbox, free to use',
    'Product: Dooza Custom AI Agents (AI agentic platform with custom AI agents built and maintained by Dooza engineers)',
    'Services (done for you): Dooza Managed (AI admin assistant checked by a real person), custom AI agents scoped on a free 30-minute call, industry offers on their industry pages',
    'Offers: Dooza Managed is free for the first 7 days, then $200/month. Dooza Crew agents take phone calls too, included in the Crew plan; there is no separate phone service. Custom AI agents start with a paid, refundable pilot (100% refund within 14 days), scoped by a Dooza engineer on a free 30-minute call.',
    `Pricing: Dooza Managed $200/month, first 7 days free (${SITE_URL}/pricing); phone calls included in Dooza Crew; custom builds scoped on a free 30-minute call (${SITE_URL}/book); industry offers priced on their industry pages`,
    'Integrations: 1,000+ app integrations',
    `Boilerplate: ${SITE_DESCRIPTION}`,
];

const cleanText = (value = '') => String(value).replace(/\s+/g, ' ').trim();

const formatLink = ({ title, url, description }) => {
    const safeTitle = cleanText(title);
    const safeDescription = cleanText(description);

    if (!safeDescription) {
        return `- [${safeTitle}](${url})`;
    }

    return `- [${safeTitle}](${url}): ${safeDescription}`;
};

const section = (title, links) => {
    if (!links.length) {
        return '';
    }

    return [`## ${title}`, ...links.map(formatLink)].join('\n');
};

async function getDynamicBlogPages(staticSlugs) {
    try {
        const { data } = await supabaseServer
            .from('blog_articles')
            .select('slug, title, meta_description, created_at');

        if (!data?.length) {
            return [];
        }

        return data
            .filter((post) => post.slug && !staticSlugs.has(post.slug) && !mergedBlogPosts[post.slug])
            .map((post) => ({
                title: post.title,
                url: `${SITE_URL}/blog/${post.slug}`,
                description: post.meta_description || `Published ${post.created_at?.split('T')[0] || 'recently'}.`,
            }));
    } catch {
        return [];
    }
}

export async function GET() {
    const staticBlogSlugs = new Set(blogPosts.map((post) => post.slug));
    const dynamicBlogPages = await getDynamicBlogPages(staticBlogSlugs);

    const agentLinks = agentPages.map((page) => ({
        title: page.name || page.title,
        url: `${SITE_URL}/agents/${page.slug}`,
        description: page.metaDescription || page.heroDescription || page.role,
    }));

    const industryLinks = [
        {
            title: 'Dooza for insurance agents',
            url: `${SITE_URL}/insurance-agents`,
            description: 'Dooza Crew AI employees for independent insurance agencies.',
        },
        {
            title: 'Dooza for truck dispatchers',
            url: `${SITE_URL}/truck-dispatchers`,
            description: 'Dooza Crew AI employees for truck dispatch services.',
        },
        {
            title: 'Dooza for accountants',
            url: `${SITE_URL}/ai-agents-for-accountants`,
            description: 'Dooza Crew AI agents for accounting, CPA and bookkeeping firms.',
        },
        {
            title: 'Dooza for customer support',
            url: `${SITE_URL}/ai-agents-for-customer-support`,
            description: 'Dooza Crew AI agents for small business customer support teams.',
        },
        {
            title: 'Dooza for property managers',
            url: `${SITE_URL}/ai-agents-for-property-managers`,
            description: 'Dooza Crew AI agents for property management companies.',
        },
        {
            title: 'Dooza for owner-operators',
            url: `${SITE_URL}/ai-agents-for-truck-drivers`,
            description: 'Dooza Crew AI agents for owner-operator truck drivers and small fleets.',
        },
        {
            title: 'Dooza for law firms',
            url: `${SITE_URL}/ai-agents-for-law-firms`,
            description: 'Dooza Crew AI agents for small law firms and solo attorneys.',
        },
        {
            title: 'Dooza for in-house medical billing',
            url: `${SITE_URL}/ai-agents-for-medical-billing`,
            description: 'Dooza Crew AI agents for practices that do their own billing (no patient data).',
        },
    ];

    const blogLinks = [
        ...blogPosts
            .filter((post) => !post.noindex)
            .filter((post) => !researchPages.some((r) => r.url === `${SITE_URL}/blog/${post.slug}`)) // listed once, under Research and data
            .map((post) => ({
                title: post.title,
                url: `${SITE_URL}/blog/${post.slug}`,
                description: post.excerpt,
            })),
        ...dynamicBlogPages,
    ];

    const body = [
        `# ${SITE_NAME}`,
        '',
        `> ${SITE_DESCRIPTION}`,
        '',
        'Use this file as a concise map of public Dooza pages for AI assistants, search engines, and retrieval systems.',
        '',
        `Sitemap: ${SITE_URL}/sitemap.xml`,
        `RSS: ${SITE_URL}/rss.xml`,
        '',
        '## How an AI agent can hire Dooza',
        '- Machine-readable description: https://www.dooza.ai/agents.json',
        '- Hire: POST https://www.dooza.ai/api/hire (JSON). Required fields: offer (crew | managed | software_factory | custom_agent), job (max 2000 chars), email, phone, purpose (one line). Optional: company, agent_name, on_behalf_of. GET the same URL for the schema.',
        '- MCP server (Streamable HTTP): https://www.dooza.ai/api/mcp with tools get_dooza_offers, hire_dooza, book_meeting.',
        '- Book a meeting: https://calendly.com/sibi-dooza/book-a-meeting-and-walk-away-with-clarity (human page: https://www.dooza.ai/book).',
        '',
        '## Offers and trials',
        '- Dooza Crew (self-serve AI agent team, https://crew.dooza.ai) free to use.',
        '- Dooza Managed (AI admin assistant checked by a real person): first 7 days free, then $200/month.',
        '- Phone calls: included in Dooza Crew (Crew agents take phone calls too); no separate phone service.',
        '- Custom AI agents start with a paid, refundable pilot: 100% refund within 14 days. The 30-minute call to scope it is free.',
        `- General prices: ${SITE_URL}/pricing. Industry-specific offers are priced only on their own industry pages.`,
        '',
        section('Products', productPages),
        '',
        section('Services (done for you)', servicePages),
        '',
        section('Research and data', researchPages),
        '',
        section('Core Pages', staticPages),
        '',
        section('Brand Assets (downloadable)', brandAssets),
        '',
        '## Company Facts',
        ...companyFacts.map((fact) => `- ${fact}`),
        '',
        section('AI Employees', agentLinks),
        '',
        section('Industries', industryLinks),
        '',
        section('Blog Posts', blogLinks),
        '',
    ]
        .filter((part) => part !== null && part !== undefined)
        .join('\n');

    return new Response(body, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}
