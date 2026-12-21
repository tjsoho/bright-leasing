/* ************************************************************
                        NOTES
************************************************************ */
// Homepage hero with animated copy and a call to action on the left.
// The image sits on the right on desktop and above the copy on mobile.
"use client";

/* ************************************************************
                        IMPORTS
************************************************************ */
import { HomePageProps } from "@/app/_config";
import { motion, useInView } from "framer-motion";
import React from "react";
import Image from "next/image";
import { BWestButton } from "@/components/ui/b-west-button";
import { RenderLineBreaks } from "@/utils/render-line-breaks";

/* ************************************************************
                        INTERFACES
************************************************************ */
interface HeroProps {
    content: HomePageProps["content"];
}

/* ************************************************************
                        COMPONENTS
************************************************************ */
export default function Hero({ content }: HeroProps) {
    /* ************************************************************
                            HOOKS
    ************************************************************ */
    const ref = React.useRef(null);
    const isInView = useInView(ref, {
        amount: 0.3, // Trigger when 30% of the element is in view
    });

    /* ************************************************************
                            ANIMATION VARIANTS
    ************************************************************ */
    const textVariants = {
        initial: { opacity: 0, y: 10 },
        animate: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.3,
                ease: [0.4, 0, 0.2, 1] as const
            }
        },
    };

    const titleVariants = {
        initial: { opacity: 0, y: 10 },
        animate: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.3,
                ease: [0.4, 0, 0.2, 1] as const
            }
        },
    };

    const paragraphVariants = {
        initial: { opacity: 0, y: 10 },
        animate: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.3,
                ease: [0.4, 0, 0.2, 1] as const
            }
        },
    };

    const buttonVariants = {
        initial: { opacity: 0, y: 10 },
        animate: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.3,
                ease: [0.4, 0, 0.2, 1] as const
            }
        },
    };

    const imageVariants = {
        initial: { opacity: 0 },
        animate: {
            opacity: 1,
            transition: {
                duration: 0.3,
                ease: [0.4, 0, 0.2, 1] as const
            }
        },
    };

    /* ************************************************************
                            RENDER
    ************************************************************ */
    return (
        <section className="pb-8 mt-0 " ref={ref}>
            {/* ***************************************************************
               HERO CONTAINER - Flex layout with content left, image right
            ****************************************************************/}
            <div className="flex flex-col lg:flex-row w-full items-center justify-center bg-white px-2">
                {/* ***************************************************************
                    LEFT CONTAINER - Heading, introduction and call to action
                ****************************************************************/}
                <motion.div
                    initial="initial"
                    animate={isInView ? "animate" : "initial"}
                    variants={textVariants}
                    className="flex-1 flex items-center justify-center px-4 md:p-12 order-2 lg:order-1 mb-12 lg:mb-0"
                >
                    <div className="max-w-xl">
                        <motion.h1
                            variants={titleVariants}
                            className={`text-brand-black mb-4 leading-none ${content.heroTitleBold ? 'h1-bold' : 'h1'}`}
                        >
                            <RenderLineBreaks text={content.heroTitle} />
                        </motion.h1>
                        <motion.p
                            variants={paragraphVariants}
                            className={`text-left w-full leading-relaxed mb-6 ${content.heroParagraphBold ? 'p-bold' : 'p'}`}
                        >
                            <RenderLineBreaks text={content.heroParagraph} />
                        </motion.p>
                        <motion.div
                            variants={buttonVariants}
                            className="flex flex-col gap-4 lg:max-w-xs w-full"
                        >
                            <BWestButton
                                text={content.headerButtonText}
                                onClick={() => window.location.href = '/contact'}
                                className="w-full"
                            />
                        </motion.div>
                    </div>
                </motion.div>

                {/* ***************************************************************
                    RIGHT CONTAINER - Hero image
                ****************************************************************/}
                <motion.div
                    initial="initial"
                    animate={isInView ? "animate" : "initial"}
                    variants={imageVariants}
                    className="flex-1 relative h-64 sm:h-80 md:h-96 lg:h-full order-2 w-full flex justify-center items-center rounded-2xl"
                >
                    <Image
                        src={content.heroImage}
                        alt="Hero Image"
                        width={400}
                        height={300}
                        className="w-[500px] h-[300px] lg:w-full lg:h-full object-cover rounded-2xl"
                    />
                </motion.div>
            </div>
        </section>
    );
}
