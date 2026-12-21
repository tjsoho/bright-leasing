/* ************************************************************
                        NOTES
************************************************************ */
// Budget and vehicle cards open the quote popup with the relevant starting inputs.
"use client";

/* ************************************************************
                        IMPORTS
************************************************************ */
import type { HomeLayout } from "@/app/home-content";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { openQuoteWithPreset } from "@/utils/open-quote-calculator";

/* ************************************************************
                        INTERFACES
************************************************************ */
type QuoteOptionsProps = { showReviews?: boolean } & (
    | { budget: HomeLayout["budget"]; cards: HomeLayout["budget1"][]; vehicles?: never }
    | { vehicles: HomeLayout["vehicles"]; cards: HomeLayout["vehicle1"][]; budget?: never });

/* ************************************************************
                        COMPONENTS
************************************************************ */
export default function QuoteOptions({ vehicles, budget, cards, showReviews }: QuoteOptionsProps) {
    /* ************************************************************
                            FUNCTIONS
    ************************************************************ */
    function selectVehicle(action: string) {
        if (action === "electric" || action === "hybrid") openQuoteWithPreset({ fuel: action });
        else if (action === "current" || action === "advice") openQuoteWithPreset({ interest: action });
        else openQuoteWithPreset({});
    }

    /* ************************************************************
                            RENDER
    ************************************************************ */
    return (
        <section className="bright-options bg-brand-cream">
            {/********************** Heading and introduction ************************/}
            <h2 className="h2">{(vehicles ?? budget).heading}</h2>
            <p className="text-small">{(vehicles ?? budget).description}</p>
            {/********************** Vehicle choices or budget bands ************************/}
            <div className="bright-grid">
                {cards.map((card, index) => (
                    <button key={index} className="bright-choice bg-white"
                        onClick={() => "action" in card ? selectVehicle(card.action) : openQuoteWithPreset({ budget: index })}>
                        {"image" in card ? <>
                            <Image src={card.image} alt={card.alt} width={350} height={205} sizes="(min-width: 960px) 290px, 45vw" />
                            <strong>{card.title}</strong>
                        </> : <><small>{card.title}</small><strong>{card.range}</strong></>}
                        <span>{card.button} <ArrowRight aria-hidden="true" /></span>
                    </button>
                ))}
            </div>
            {/********************** Review strip ************************/}
            {budget && showReviews && <a className="bright-strip bg-brand-yellow" href={budget.linkUrl}>
                {Number(budget.stars) > 0 && <span aria-hidden="true">{Array.from({ length: Number(budget.stars) }, (_, i) => <Star key={i} size={17} fill="currentColor" />)}</span>}
                {budget.strip} <ArrowRight aria-hidden="true" size={19} />
            </a>}
        </section>
    );
}
