import Link from 'next/link';
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_E164, CONTACT_CALL_DISPLAY, CONTACT_CALL_E164, CONTACT_EMAIL } from '../lib/contact';
import Image from 'next/image';
import { Twitter, Linkedin } from 'lucide-react';

const Footer = ({ variant = 'light' }) => {
    const isDark = variant === 'dark';

    return (
        <footer className={`pt-16 pb-8 ${isDark
                ? 'bg-[#0a0a0f] border-t border-white/5'
                : 'bg-white border-t border-slate-100'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/logo.png" alt="Dooza" className="rounded-lg" width={32} height={32} />
                        <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-primary-600'}`}>
                            Dooza
                        </span>
                    </Link>
                    <p className={`text-sm max-w-xs text-center md:text-left ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                        <span className={`block font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Don&rsquo;t do it. Dooza it.</span>
                        Build, grow, and scale your business with AI-powered solutions.
                    </p>
                </div>

                {/* Links */}
                <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 py-8 border-y ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                    <div>
                        <p className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Products</p>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Dooza Crew
                                </Link>
                            </li>
                            <li><a href="https://apps.apple.com/app/id6826755309" target="_blank" rel="noopener noreferrer" data-source="footer-ios" aria-label="Download Dooza Crew on the App Store" className="inline-flex items-center gap-2 rounded-lg bg-black px-3.5 py-2 text-white hover:bg-[#14213D]"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-white"><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.84-3.49.84-.72 0-1.83-.82-3.01-.8-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.25-.02 2.04-1.13 2.8-2.25.88-1.29 1.24-2.54 1.26-2.6-.03-.01-2.42-.93-2.47-3.7zM14.07 5.83c.64-.78 1.07-1.85.95-2.93-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.78-.97 2.83 1.02.08 2.07-.52 2.71-1.28z"/></svg><span className="text-left leading-none"><span className="block text-[10px]">Download on the</span><span className="block text-[15px] font-semibold">App Store</span></span></a></li>
                        </ul>
                    </div>
                    <div>
                        <p className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Solutions</p>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/trucking-insurance-leads" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Trucking Insurance Leads
                                </Link>
                            </li>
                            <li>
                                <Link href="/agents/outbound-pro" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Outbound Pro
                                </Link>
                            </li>
                            <li>
                                <Link href="/agents/lead-gen-pro" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Lead Gen Pro
                                </Link>
                            </li>
                            <li>
                                <Link href="/agents/ugc-reel-creator" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    UGC Reel Creator
                                </Link>
                            </li>
                            <li>
                                <Link href="/agents/ranky" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Ranky
                                </Link>
                            </li>
                            <li>
                                <Link href="/agents/voice-pro" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Voice Pro
                                </Link>
                            </li>
                            <li>
                                <Link href="/pricing" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Dooza Managed
                                </Link>
                            </li>
                            <li>
                                <Link href="/software-factory" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Software Factory
                                </Link>
                            </li>
                            <li>
                                <Link href="/automated-customer-support"className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Automated Customer Support
                                </Link>
                            </li>
                            <li>
                                <Link href="/customer-support-automation-agency" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Customer Support Automation
                                </Link>
                            </li>
                            <li>
                                <Link href="/workflow-automation" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Workflow Automation
                                </Link>
                            </li>
                            <li>
                                <Link href="/ai-customer-support" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    AI Customer Support
                                </Link>
                            </li>
                            <li>
                                <Link href="/customer-support-ai" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Support Workflow
                                </Link>
                            </li>
                            <li>
                                <Link href="/insurance-agents" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Insurance Agents
                                </Link>
                            </li>
                            <li>
                                <Link href="/truck-dispatchers" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Truck Dispatchers
                                </Link>
                            </li>
                            <li>
                                <Link href="/ai-agents-for-accountants" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Accountants
                                </Link>
                            </li>
                            <li>
                                <Link href="/ai-agents-for-customer-support" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Customer Support
                                </Link>
                            </li>
                            <li>
                                <Link href="/ai-agents-for-property-managers" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Property Managers
                                </Link>
                            </li>
                            <li>
                                <Link href="/ai-agents-for-truck-drivers" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Owner-Operators
                                </Link>
                            </li>
                            <li>
                                <Link href="/ai-agents-for-law-firms" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Law Firms
                                </Link>
                            </li>
                            <li>
                                <Link href="/ai-agents-for-medical-billing" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Medical Billing
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <p className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Company</p>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/partners" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Partners
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/brand" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Brand Resources
                                </Link>
                            </li>
                            <li>
                                <Link href="/brand#press" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Press &amp; Collaborations
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <p className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Resources</p>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/blog" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link href="/ai-2027-tracker" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    AI 2027 Tracker
                                </Link>
                            </li>
                            <li>
                                <Link href="/ai-slop-checker" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Free AI Slop Checker
                                </Link>
                            </li>
                            <li>
                                <Link href="/insurance-lead-cost-calculator" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Insurance Lead Cost Calculator
                                </Link>
                            </li>
                            <li>
                                <Link href="/llms-txt-generator" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    llms.txt Generator
                                </Link>
                            </li>
                            <li>
                                <Link href="/utm-builder" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    UTM Builder
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog/ai-employees-transforming-small-business" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    AI Employees Guide
                                </Link>
                            </li>
                            <li>
                                <Link href="/dooza-vs-sintra" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Dooza vs Sintra AI
                                </Link>
                            </li>
                            <li>
                                <Link href="/dooza-vs-marblism" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Dooza vs Marblism
                                </Link>
                            </li>
                            <li>
                                <Link href="/sintra-alternatives" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Sintra AI Alternatives
                                </Link>
                            </li>
                            <li>
                                <Link href="/dooza-vs-profound" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Dooza vs Profound
                                </Link>
                            </li>
                            <li>
                                <Link href="/profound-alternatives" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Profound Alternatives
                                </Link>
                            </li>
                            <li>
                                <Link href="/customer-service-outsourcing" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Customer Service Outsourcing
                                </Link>
                            </li>
                            <li>
                                <Link href="/customer-service-virtual-assistant" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Customer Service VA
                                </Link>
                            </li>
                            <li>
                                <Link href="/gorgias-alternatives" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Gorgias Alternatives
                                </Link>
                            </li>
                            <li>
                                <Link href="/ai-automation-examples" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    AI Automation Examples
                                </Link>
                            </li>
                            <li>
                                <Link href="/best-customer-service-automation-software" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Support Automation Calculator
                                </Link>
                            </li>
                            <li>
                                <Link href="/customer-service-automation-solutions" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Support Automation Planner
                                </Link>
                            </li>
                            <li>
                                <Link href="/ai-content-automation" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    AI Content Automation
                                </Link>
                            </li>
                            <li>
                                <Link href="/ai-blog-automation" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    AI Blog Automation
                                </Link>
                            </li>
                            <li>
                                <Link href="/start-ai-automation-agency" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Start AI Automation Agency
                                </Link>
                            </li>
                            <li>
                                <Link href="/marblism-alternatives" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Marblism Alternatives
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <p className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Legal</p>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/privacy" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Privacy
                                </Link>
                            </li>
                            <li>
                                <Link href="/anti-spam-policy" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Anti-Spam Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    Terms
                                </Link>
                            </li>
                            <li>
                                <Link href="/sms-opt-in" className={`text-sm py-1 inline-block transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
                                    SMS Opt-in
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className={`text-center text-sm md:text-left ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                        © {new Date().getFullYear()} Adam Laboratory Inc. All rights reserved.
                    </p>
                    <p className={`text-center text-xs md:text-left ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                        Dooza.ai is a product of Adam Laboratory Inc., a Delaware corporation.
                    </p>
                    <p className={`text-center text-sm font-medium md:text-left ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                        Talk to us: call{' '}
                        <a href={`tel:${CONTACT_CALL_E164}`} className="underline">{CONTACT_CALL_DISPLAY}</a>
                        {' '}· text{' '}<a href={`sms:${CONTACT_PHONE_E164}`} className="underline">{CONTACT_PHONE_DISPLAY}</a>
                        {' '}· <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>
                        {' '}· <Link href="/contact" className="underline">Contact</Link>
                    </p>
                    <p className={`text-center text-xs md:text-left ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                        Press, guest posts, collaborations or comparison corrections:{' '}
                        <a href="mailto:achilles@dooza.org" className="underline">achilles@dooza.org</a>
                    </p>
                    <div className={`flex gap-2 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                        <a
                            href="https://twitter.com/sibinarendran"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Follow us on Twitter"
                            className={`tap-target rounded-full transition-colors ${isDark ? 'hover:text-white' : 'hover:text-primary-600'}`}
                        >
                            <Twitter size={20} />
                        </a>
                        <a
                            href="https://www.linkedin.com/company/110144933/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Follow us on LinkedIn"
                            className={`tap-target rounded-full transition-colors ${isDark ? 'hover:text-white' : 'hover:text-primary-600'}`}
                        >
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
