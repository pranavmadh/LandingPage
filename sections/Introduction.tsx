"use client";
import Tag from "@/components/Tag";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

const text =
  "Your creative process deserves You're racing to createexceptional work, but traditionaldesign tools slow you down withunnecessary complexity andsteep learning curves.";
const words = text.split(" ");
export default function Introduction() {
  const scrollTarget = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollTarget,
    offset: ["start end", "end end"],
  });

  return (
    <section className="py-24 flex justify-center lg:py-40">
      <div className="container">
        <div className="sticky top-30">
          <div className="flex justify-center">
            <Tag>Introducing Layers</Tag>
          </div>
          <div className="text-4xl md:text-6xl lg:text-7xl text-center font-medium mt-10">
            <span>Your creative process deserves better.</span>
            <span className="">
              {words.map((word, index) => {
                // Each word gets its own color transform
                const wordStart = index / words.length;
                const wordEnd = wordStart + 1 / words.length;
                // Animate from gray to white
                const opacity = useTransform(
                  scrollYProgress,
                  [wordStart, wordEnd],
                  [0, 1]
                );
                return (
                  <motion.span key={index} style={{ opacity }}>
                    {word}{" "}
                  </motion.span>
                );
              })}
            </span>
            <span className="text-lime-400">
              That&apos;s why we built Layers
            </span>
          </div>
        </div>
        <div className="h-[150vh]" ref={scrollTarget}></div>
      </div>
    </section>
  );
}
