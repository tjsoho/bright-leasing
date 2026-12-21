/* ************************************************************
                        NOTES
************************************************************ */
// Homepage introduction with estimate and process links over a full-width coastal photo.
"use client";

/* ************************************************************
                        IMPORTS
************************************************************ */
import type { HomeLayout } from "@/app/home-content";
import Image from "next/image";
import { Route } from "lucide-react";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { BWestButton } from "@/components/ui/b-west-button";
import { openQuoteCalculator } from "@/utils/open-quote-calculator";

/* ************************************************************
                        INTERFACES
************************************************************ */
interface HeroProps { hero: HomeLayout["hero"] }

/* ************************************************************
                        COMPONENTS
************************************************************ */
export default function Hero({ hero }: HeroProps) {
    /* ************************************************************
                            HOOKS
    ************************************************************ */
    const ref = useRef<HTMLElement>(null);
    const visible = useInView(ref, { once: true });
    const reduced = useReducedMotion();

    const highlight = hero.underline.trim();
    const start = highlight ? hero.heading.indexOf(highlight) : -1;

    /* ************************************************************
                            ANIMATION VARIANTS
    ************************************************************ */
    const intro = { start: { opacity: 0, y: 12 }, end: { opacity: 1, y: 0 } };

    /* ************************************************************
                            RENDER
    ************************************************************ */
    return (
        <section ref={ref} className="bright-hero" aria-labelledby="home-headline">
            {/********************** LEFT CONTAINER - Estimate and process links ************************/}
            <motion.div variants={intro} initial={reduced ? false : "start"} animate={visible ? "end" : "start"}
                transition={{ duration: reduced ? 0 : 0.6, ease: "easeOut" }}>
                {hero.eyebrow && <div className="bright-label">{hero.eyebrow}</div>}
                <h1 id="home-headline" className="h1 text-brand-black">
                    {start < 0 ? hero.heading : <>
                        {hero.heading.slice(0, start)}<span>{highlight}</span>{hero.heading.slice(start + highlight.length)}
                    </>}
                </h1>
                <p className="p">{hero.description}</p>
                <div className="bright-actions">
                    <BWestButton text={hero.button} onClick={openQuoteCalculator} className="bright-cta" />
                    <motion.a href={hero.linkUrl} className="bright-guide text-brand-black"
                        whileHover={reduced ? undefined : { y: -2 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}>
                        <span className="bg-brand-cream" aria-hidden="true">
                            <Route strokeWidth={2} />
                        </span>
                        {hero.linkText}
                    </motion.a>
                </div>
            </motion.div>
            {/********************** RIGHT CONTAINER - Coastal drive ************************/}
            <div className="bright-photo">
                <Image src={hero.image} alt={hero.alt}
                    fill sizes="(min-width: 861px) 73vw, 100vw" priority />
            </div>
        </section>
    );
}
