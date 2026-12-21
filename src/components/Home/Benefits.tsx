/* ************************************************************
                        NOTES
************************************************************ */
// Four editable benefits and a direct entry to the comparison calculator.
"use client";

/* ************************************************************
                        IMPORTS
************************************************************ */
import { BadgePercent, CalendarCheck, PiggyBank, ReceiptText } from "lucide-react";
import type { HomeLayout } from "@/app/home-content";
import { BWestButton } from "@/components/ui/b-west-button";
import { openQuoteWithPreset } from "@/utils/open-quote-calculator";

/* ************************************************************
                        INTERFACES
************************************************************ */
interface BenefitsProps {
    heading: string;
    items: HomeLayout["benefit1"][];
    comparison: HomeLayout["comparison"];
}

/* ************************************************************
                        COMPONENTS
************************************************************ */
const icons = new Map([["percent", BadgePercent], ["calendar", CalendarCheck], ["receipt", ReceiptText], ["savings", PiggyBank]]);

export default function Benefits({ heading, items, comparison }: BenefitsProps) {
    /* ************************************************************
                            RENDER
    ************************************************************ */
    return (
        <section className="bright-section bright-benefits bg-brand-cream">
            <h2 className="h2">{heading}</h2>
            {/********************** Benefits - Four illustrated explanations ************************/}
            <div className="bright-grid">
                {items.map(({title, description, icon}, i) => {
                    const Icon = icons.get(icon) ?? BadgePercent;
                    return <div key={i}>
                        <span className="bg-white"><Icon aria-hidden="true" size={26} /></span>
                        <h3 className="h3">{title}</h3>
                        <p className="text-small">{description}</p>
                    </div>;
                })}
            </div>
            <div className="bright-compare bg-brand-black text-white">
                {/********************** LEFT CONTAINER - Comparison introduction ************************/}
                <div><h3 className="h3">{comparison.heading}</h3><p className="text-small">{comparison.description}</p></div>
                {/********************** RIGHT CONTAINER - Calculator shortcut ************************/}
                <BWestButton className="bright-cta" text={comparison.button} onClick={() => openQuoteWithPreset({compare: true})} />
            </div>
        </section>
    );
}
