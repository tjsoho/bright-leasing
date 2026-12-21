/* ************************************************************
                        NOTES
************************************************************ */
// Shared animated button for estimate, consultant and employer requests.
"use client";

/* ************************************************************
                        IMPORTS
************************************************************ */
import { BWestButton } from "@/components/ui/b-west-button";
import { openQuoteWithPreset } from "@/utils/open-quote-calculator";

/* ************************************************************
                        INTERFACES
************************************************************ */
interface QuoteActionProps {
    interest?: "advice" | "employer";
    text: string;
}

/* ************************************************************
                        COMPONENTS
************************************************************ */
export default function QuoteAction({ interest, text }: QuoteActionProps) {
    /* ************************************************************
                            RENDER
    ************************************************************ */
    return (
        <BWestButton text={text} className="bright-cta" variant={interest === "employer" ? "inverted" : undefined}
            onClick={() => openQuoteWithPreset(interest ? { interest } : {})} />
    );
}
