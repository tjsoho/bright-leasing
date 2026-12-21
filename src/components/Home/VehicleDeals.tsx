/* ************************************************************
                        NOTES
************************************************************ */
// Example vehicle budgets use the same weekly calculation as the quote popup.
"use client";

/* ************************************************************
                        IMPORTS
************************************************************ */
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { HomeLayout } from "@/app/home-content";
import { openQuoteWithPreset } from "@/utils/open-quote-calculator";
import { weeklyEstimate } from "../../../public/quote-calculator/estimate.mjs";
import CardRail from "./CardRail";

/* ************************************************************
                        INTERFACES
************************************************************ */
interface DealProps {
    cards: HomeLayout["deal1"][];
    deals: HomeLayout["deals"];
    settings: HomeLayout["comparison"];
}

/* ************************************************************
                        COMPONENTS
************************************************************ */
const number = new Intl.NumberFormat("en-AU");
export default function VehicleDeals({ cards, deals, settings }: DealProps) {
    /* ************************************************************
                            RENDER
    ************************************************************ */
    if (!cards.length) return null;
    const assumptions = deals.assumptions
        .replaceAll("{salary}", number.format(+settings.salary))
        .replaceAll("{term}", settings.term)
        .replaceAll("{kilometres}", number.format(+settings.kilometres))
        .replaceAll("{leaseRate}", settings.leaseRate);
    return (
        <section className="bright-section bright-deals">
            {/********************** Vehicle cards - Pick an example to customise ************************/}
            <CardRail heading={deals.heading} description={deals.description}>
                {cards.map(({ image, alt, title, fuel, price }, index) => {
                    const type = fuel === "hybrid" || fuel === "electric" || fuel === "ute" ? fuel : "standard";
                    const weekly = weeklyEstimate(Number(price), type, settings);
                    return (
                        <article key={index} className="bg-white">
                            <Image src={image} alt={alt} width={460} height={260} sizes="(max-width: 640px) 80vw, 400px" />
                            <h3 className="h3">{title}</h3>
                            <div className="deal-price">{weekly === null ? deals.personalised : <><strong>${number.format(weekly)}</strong> {deals.weeklyLabel}</>}</div>
                            <button className="bg-brand-yellow" onClick={() => openQuoteWithPreset({ fuel: type, price, model: title })}
                                aria-label={deals.button + " for " + title}>{deals.button} <ArrowUpRight size={18} aria-hidden="true" /></button>
                        </article>
                    );
                })}
            </CardRail>
            {/********************** Assumptions shared by all vehicles ************************/}
            <p className="deal-note">* {assumptions} {deals.note}</p>
        </section>
    );
}
