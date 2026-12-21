/* ************************************************************
                        NOTES
************************************************************ */
// Public homepage preview. Keep CMS content for the leasing introduction, employers and FAQs.
/* ************************************************************
                        IMPORTS
************************************************************ */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import getPage from "@/server-actions/page";
import { homePageFallbackData, HomePageProps } from "./_config";
import Benefits from "@/components/Home/Benefits";
import VehicleDeals from "@/components/Home/VehicleDeals";
import CardRail from "@/components/Home/CardRail";
import { getHomeLayout, reviewKeys, dealKeys, withExpandedFaqs } from "./home-content";
import Hero from "@/components/Home/Hero";
import QuoteOptions from "@/components/Home/QuoteOptions";
import QuoteAction from "@/components/Home/QuoteAction";
import Section7 from "@/components/Home/Section7";
import { RenderLineBreaks } from "@/utils/render-line-breaks";
import { buildPageMetadata } from "@/utils/seo";

/* ************************************************************
                        FUNCTIONS
************************************************************ */
function reviewerName(name: string) {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0];
    const initial = Array.from(parts[parts.length - 1])[0];
    return `${parts[0]} ${initial.toUpperCase()}.`;
}

export async function generateMetadata(): Promise<Metadata> {
    return buildPageMetadata("home");
}

/* ************************************************************
                        COMPONENTS
************************************************************ */
export default async function Home() {
    const { content } = await getPage<HomePageProps>("home", homePageFallbackData);
    const layout = getHomeLayout(content);
    const { hero, introduction, process, consultant, employer, reviews, closing } = layout;
    const budgets = [layout.budget1, layout.budget2, layout.budget3, layout.budget4];
    const choices = [layout.vehicle1, layout.vehicle2, layout.vehicle3, layout.vehicle4];
    const steps = [layout.step1, layout.step2, layout.step3];
    const stories = reviewKeys.map(key => layout[key]).filter(item => item.name.trim() && item.quote.trim());
    const models = dealKeys.map(key => layout[key]).filter(model => model.enabled === "yes");

    /* ************************************************************
                            RENDER
    ************************************************************ */
    return (
        <div className="bright-home text-brand-black" data-quote-budgets={JSON.stringify(budgets)} data-comparison={JSON.stringify({ ...layout.comparison, popup: layout.popup, phone: layout.header.phone })}>
            {/********************** Hero and interactive budgets ************************/}
            <Hero hero={hero} />
            <QuoteOptions budget={layout.budget} cards={budgets} showReviews={!!stories.length} />
            <VehicleDeals cards={models} deals={layout.deals} settings={layout.comparison} />
            {/********************** LEFT CONTAINER - Leasing explained | RIGHT CONTAINER - Everyday driving ************************/}
            <section className="bright-split bright-intro bg-brand-black text-white">
                <div>
                    <h2 className="h2">{introduction.heading}</h2>
                    <p className="text-small"><RenderLineBreaks text={content.section2paragraph} /></p>
                    <Link href={introduction.linkUrl}>{introduction.linkText} →</Link>
                </div>
                <div className="bright-photo">
                    <Image src={introduction.image} alt={introduction.alt} fill sizes="(min-width: 900px) 45vw, 95vw" />
                </div>
            </section>
            {/********************** Vehicle choices and process ************************/}
            <Benefits heading={layout.benefits.heading} comparison={layout.comparison}
                items={[layout.benefit1, layout.benefit2, layout.benefit3, layout.benefit4]} />
            <section id="how-it-works" className="bright-section">
                <div className="bright-label">{process.eyebrow}</div>
                <h2 className="h2">{process.heading}</h2>
                <ol className="bright-trio">
                    {steps.map(({title, description}, i) => (
                        <li key={i}><span className="bg-brand-yellow">0{i+1}</span>
                            <h3 className="h3">{title}</h3><p className="text-small">{description}</p>
                        </li>
                    ))}
                </ol>
            </section>
            {/********************** LEFT CONTAINER - Consultant photo | RIGHT CONTAINER - Personal support ************************/}
            <QuoteOptions vehicles={layout.vehicles} cards={choices} />
            <section className="bright-split bright-band bg-brand-black text-white">
                <div className="bright-photo">
                    <Image src={consultant.image} alt={consultant.alt} fill sizes="(min-width: 900px) 45vw, 95vw" />
                </div>
                <div>
                    <div className="bright-label">{consultant.eyebrow}</div>
                    <h2 className="h2">{consultant.heading}</h2>
                    <p className="text-small">{consultant.description}</p>
                    <QuoteAction interest="advice" text={consultant.button} />
                </div>
            </section>
            {/********************** LEFT CONTAINER - Employer benefits | RIGHT CONTAINER - Lifestyle photo ************************/}
            <section className="bright-split bright-band bg-brand-yellow">
                <div>
                    <h2 className="h2"><RenderLineBreaks text={content.section5title} /></h2>
                    <p className="text-small"><RenderLineBreaks text={content.section5description} /></p>
                    <QuoteAction interest="employer" text={content.section5buttonText || "Partner with Bright"} />
                    <Link href={employer.linkUrl}>{employer.linkText} →</Link>
                </div>
                <div className="bright-photo">
                    <Image src={employer.image} alt={employer.alt} fill sizes="(min-width: 900px) 45vw, 95vw" />
                </div>
            </section>
            {/********************** Customer stories and frequently asked questions ************************/}
            {stories.length > 0 && <section id="customer-reviews" className="bright-section bg-brand-cream">
                <CardRail heading={reviews.heading}>
                    {stories.map(({name, quote, source, stars}, index) => (
                        <figure key={index} className="bg-white">
                            {Number(stars) > 0 && <span role="img" aria-label={`${stars} out of 5 stars`}>{"★".repeat(Number(stars))}</span>}
                            <blockquote>“{quote}”</blockquote>
                            <figcaption><strong>{reviewerName(name)}</strong> · {source}</figcaption>
                        </figure>
                    ))}
                </CardRail>
                <a href={reviews.linkUrl} target="_blank" rel="noopener noreferrer">{reviews.linkText} ↗</a>
            </section>}
            <Section7 content={withExpandedFaqs(content)} faq={layout.faq} />
            {/********************** Final estimate invitation ************************/}
            <section className="bright-finish bg-brand-teal">
                <h2 className="h2">{closing.heading}</h2>
                <QuoteAction text={closing.button} />
            </section>
        </div>
    );
}

/* ************************************************************
                        EXPORTS
************************************************************ */
export const dynamic = "force-dynamic";
export const revalidate = 0;
