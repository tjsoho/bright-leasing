/* ************************************************************
                        NOTES
************************************************************ */
// Native scrolling for touch and keyboard users. Arrow controls move one card at a time.
"use client";

/* ************************************************************
                        IMPORTS
************************************************************ */
import { useId, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/* ************************************************************
                        INTERFACES
************************************************************ */
interface RailProps {
    heading: string;
    description?: string;
    children: ReactNode;
}

/* ************************************************************
                        COMPONENTS
************************************************************ */
export default function CardRail({ heading, description, children }: RailProps) {
    /* ************************************************************
                            HOOKS
    ************************************************************ */
    const id = useId();
    const rail = useRef<HTMLDivElement>(null);

    /* ************************************************************
                            FUNCTIONS
    ************************************************************ */
    function move(direction: number) {
        const row = rail.current;
        if (!row || row.children.length < 2) return;
        const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
        const end = row.scrollWidth - row.clientWidth;
        const next = direction < 0 && row.scrollLeft < 1 ? end :
            direction > 0 && row.scrollLeft >= end - 1 ? 0 : row.scrollLeft + step * direction;
        row.scrollTo({ left: next, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }

    /* ************************************************************
                            RENDER
    ************************************************************ */
    return (
        <>
            <div className="rail-heading">
                {/********************** LEFT CONTAINER - Section introduction ************************/}
                <div><h2 id={id} className="h2">{heading}</h2>{description && <p className="text-small">{description}</p>}</div>
                {/********************** RIGHT CONTAINER - Scroll controls ************************/}
                <div className="rail-controls">
                    <button aria-label={`Previous card in ${heading}`} onClick={() => move(-1)}><ArrowLeft aria-hidden="true" /></button>
                    <button aria-label={`Next card in ${heading}`} onClick={() => move(1)}><ArrowRight aria-hidden="true" /></button>
                </div>
            </div>
            {/********************** Horizontal cards ************************/}
            <div className="bright-rail" ref={rail} role="region" aria-labelledby={id} tabIndex={0}>{children}</div>
        </>
    );
}
