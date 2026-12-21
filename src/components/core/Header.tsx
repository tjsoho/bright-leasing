/* ************************************************************
                        NOTES
************************************************************ */
// Public header with navigation on the left and quote and menu controls on the right.
"use client";

/* ************************************************************
                        IMPORTS
************************************************************ */
import { openQuoteCalculator } from "@/utils/open-quote-calculator";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BWestSmallButton } from "../ui/b-west-small";
import BubbleMenu from "./BubbleMenu";
import BubbleMenuMobile from "./BubbleMenuMobile";

/* ************************************************************
                        INTERFACES
************************************************************ */
interface HeaderProps {
  headerButtonText?: string;
  phone: string;
}

/* ************************************************************
                        COMPONENTS
************************************************************ */
const Header = ({ phone, headerButtonText = "Start in 60 Seconds" }: HeaderProps) => {
  /* ************************************************************
                          HOOKS
  ************************************************************ */
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const phoneHref = "tel:" + phone.replace(/[^+0-9]/g, "");

  // Don't render header on admin pages
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  /* ************************************************************
                          RENDER
  ************************************************************ */

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center w-full">
          {/* ************************************************************
								Left Column - Logo (Mobile & Desktop)
					************************************************************/}
          <motion.div
            className="flex items-center gap-6 bg-brand-teal rounded-full pl-4 lg:px-6 py-4 justify-center lg:justify-between relative overflow-hidden flex-shrink-0"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              isLoaded ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }
            }
            transition={{ duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ transformOrigin: "left center" }}
          >
            {/* Content that appears as bubble grows */}
            <motion.div
              className="flex items-center gap-6 relative z-10"
              initial={{ opacity: 0 }}
              animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            >
              <div>
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3">
                  <Image
                    src="/images/brightlogo.png"
                    alt="Bright Leasing home"
                    width={120}
                    height={100}
                    className="w-[80%] lg:w-full h-auto"
                  />
                </Link>
              </div>
              {/* Navigation Tabs - Hidden on mobile */}
              <div className="hidden lg:flex bg-brand-teal rounded-full p-1">
                <Link
                  href="/employees"
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 hover:bg-brand-yellow hover:text-brand-black hover:scale-105 group"
                >
                  Employees
                  {/* add a plus icon to the right of the text */}
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </Link>
                <Link
                  href="/employers"
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 hover:bg-brand-yellow hover:text-brand-black hover:scale-105 group"
                >
                  Employers
                  {/* add a plus icon to the right of the text */}
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </Link>
              </div>
            </motion.div>
          </motion.div>

          {/* ************************************************************
						Right Column - Desktop Action Buttons
					************************************************************/}
          <div className="hidden lg:flex items-center gap-4 bg-brand-cream rounded-full px-6 py-5 flex-shrink-0">
            <a href={phoneHref} className="text-brand-black font-semibold text-sm hover:underline">{phone}</a>
            <BWestSmallButton
              text={headerButtonText}
              onClick={openQuoteCalculator}
            />
            {/* <button className=" border border-brand-black rounded-full text-brand-black hover:bg-brand-black hover:text-white transition-colors text-sm px-8 py-2">
							Login
						</button> */}
            <div className="relative ">
              <button
                onClick={() => {
                  setIsMenuOpen(true);
                }}
                className="w-10 h-10 border border-brand-black rounded-full flex items-center justify-center hover:bg-brand-black hover:text-white transition-colors relative z-20"
                aria-label="Open menu"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              {/* Desktop Bubble Menu */}
              <div className="hidden lg:block">
                <BubbleMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} headerButtonText={headerButtonText} />
              </div>
            </div>
          </div>

          {/* ************************************************************
						Right Column - Mobile Menu Button
					************************************************************/}
          <a href={phoneHref} className="ml-auto mr-2 lg:hidden rounded-full bg-brand-cream text-brand-black px-2 py-3 text-xs font-semibold whitespace-nowrap">
            {phone}
          </a>
          <div className="lg:hidden relative bg-brand-teal rounded-full p-2 flex-shrink-0">
            <button
              onClick={() => {
                setIsMenuOpen(!isMenuOpen);
              }}
              className="p-2 rounded-full flex items-center justify-center hover:bg-brand-teal/80 transition-colors relative z-20"
              aria-label="Toggle menu"
            >
              <svg
                className="w-5 h-5 text-brand-yellow"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Bubble Menu - Rendered outside container for proper z-index */}
          <div className="lg:hidden">
            <BubbleMenuMobile isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} headerButtonText={headerButtonText} />
          </div>
        </div>
      </header>
    </>
  );
};

/* ************************************************************
                        EXPORTS
************************************************************ */
export default Header;
