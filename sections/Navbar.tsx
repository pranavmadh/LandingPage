"use client";
import Image from "next/image";
import logoImage from "@/assets/images/logo.svg";
import Button from "@/components/Button";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { animate, AnimatePresence, motion } from "framer-motion";

const NavLInks = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Integrations", href: "#integrations" },
  { label: "FAQs", href: "#faqs" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <section className="py-4 px-4 lg:py-8 flex justify-center items-center fixed w-full top-0 z-50">
        <div className="container px-2 max-w-5xl">
          <div className="border border-white/15  rounded-[27px] backdrop-blur  bg-neutral-950/70">
            <div className="grid grid-cols-2 lg:grid-cols-3 p-2 items-center px-4 ">
              <div>
                <Image
                  src={logoImage}
                  alt="Icon logo"
                  className="h-9 w-auto md:h-auto"
                />
              </div>
              <div className="hidden lg:flex justify-center items-center">
                <nav className="flex gap-6 font-medium">
                  {NavLInks.map((nav) => (
                    <a href={nav.href} key={nav.label}>
                      {nav.label}
                    </a>
                  ))}
                </nav>
              </div>
              <div className="flex justify-end">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="feather feather-menu lg:hidden cursor-pointer"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <line
                    x1="3"
                    y1="6"
                    x2="21"
                    y2="6"
                    className={twMerge(
                      "transition-transform duration-300 transform origin-left",
                      isOpen && "rotate-45 -translate-y-1"
                    )}
                  />
                  <line
                    x1="3"
                    y1="12"
                    x2="21"
                    y2="12"
                    className={twMerge(
                      "transition-opacity duration-300",
                      isOpen ? "opacity-0" : "opacity-100"
                    )}
                  />
                  <line
                    x1="3"
                    y1="18"
                    x2="21"
                    y2="18"
                    className={twMerge(
                      "transition-transform duration-300 transform origin-left",
                      isOpen && "-rotate-45 translate-y-1"
                    )}
                  />
                </svg>
                <div className="lg:flex gap-4 hidden">
                  <Button variant="secondary">Log In</Button>
                  <Button variant="primary">Sign Up</Button>
                </div>
              </div>
            </div>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  className=" overflow-hidden"
                >
                  <div className="flex flex-col items-center gap-3 pb-4">
                    {NavLInks.map((link) => (
                      <a href={link.href} key={link.label} className="py-2">
                        {link.label}
                      </a>
                    ))}
                    <Button variant="secondary">Log In</Button>
                    <Button variant="primary">Sign Up</Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
      <div className="pb-[86px]"></div>
    </>
  );
}
