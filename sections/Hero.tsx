"use client";
import Button from "@/components/Button";
import designExampleone from "@/assets/images/design-example-1.png";
import designExampletwo from "@/assets/images/design-example-2.png";
import Image from "next/image";
import Pointer from "@/components/Pointer";
import { motion, useAnimate } from "framer-motion";
import { useEffect } from "react";
import customCursor from "@/assets/images/cursor-you.svg";
import { url } from "inspector";

export default function Hero() {
  const [leftDesigScope, leftDesignAnimate] = useAnimate();
  const [leftPointerScope, leftPointerAnimate] = useAnimate();
  const [rightDesigScope, rightDesignAnimate] = useAnimate();
  const [rightPointerScope, rightPointerAnimate] = useAnimate();

  useEffect(() => {
    leftDesignAnimate([
      [leftDesigScope.current, { opacity: [0, 1] }, { duration: 0.5 }],
      [leftDesigScope.current, { x: 0, y: 0 }, { duration: 0.5 }],
    ]);
    leftPointerAnimate([
      [leftPointerScope.current, { opacity: 1 }, { duration: 0.5 }],
      [leftPointerScope.current, { x: 0, y: -100 }, { duration: 0.5 }],
      [
        leftPointerScope.current,
        { x: 0, y: [0, 16, 0] },
        { duration: 0.5, ease: "easeInOut" },
      ],
    ]);
    rightDesignAnimate([
      [rightDesigScope.current, { opacity: [0, 1] }, { duration: 0.5 }],
      [rightDesigScope.current, { x: 0, y: 0 }, { duration: 0.5, delay: 1.5 }],
    ]);
    rightPointerAnimate([
      [
        rightPointerScope.current,
        { opacity: 1 },
        { duration: 0.5, delay: 1.5 },
      ],
      [rightPointerScope.current, { x: 0, y: -100 }, { duration: 0.5 }],
    ]);
  }, []);
  return (
    <section
      className="py-24 flex justify-center px-2 overflow-x-clip"
      style={{
        cursor: `url(${customCursor.src}) , auto`,
      }}
    >
      <div className="container relative">
        <motion.div
          ref={leftPointerScope}
          initial={{ opacity: 1, x: -200, y: 100 }}
          className="absolute top-96 left-56 hidden lg:flex z-20"
        >
          <Pointer name="Unni Tate" color="blue" />
        </motion.div>
        <motion.div
          ref={rightPointerScope}
          className="absolute top-4 right-72 hidden lg:flex"
          initial={{ opacity: 1, x: 250, y: 100 }}
        >
          <Pointer name="Andrew Kannan" color="red" />
        </motion.div>
        <motion.div
          ref={leftDesigScope}
          initial={{ opacity: 0, x: -100, y: 100 }}
          className="absolute -left-36 top-16 hidden lg:flex"
          drag
        >
          <Image src={designExampleone} alt="design one" draggable="false" />
        </motion.div>
        <motion.div
          ref={rightDesigScope}
          className="absolute -right-64 -top-16 hidden lg:flex"
          drag
          initial={{ opacity: 0, x: 100, y: 100 }}
        >
          <Image src={designExampletwo} alt="design one" draggable="false" />
        </motion.div>
        <div className="flex justify-center">
          <div className="inline-flex py-2 px-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full text-neutral-950 font-semibold items-center justify-center">
            ✨ $9.5M seed round raised
          </div>
        </div>
        <h1 className="text-6xl md:text-7xl lg:text-8xl text-center mt-6 font-medium max-w-5xl mx-auto">
          Impactful Design, created effortlessly
        </h1>
        <p className="text-center text-xl text-white/50 mt-8 max-w-2xl w-auto mx-auto">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium
          est repellat perferendis obcaecati illum sit ipsa, itaque
        </p>
        <form className="flex border border-white/15 p-2 mt-8 rounded-full max-w-lg md:w-lg justify-between mx-auto">
          <input
            type="email"
            placeholder="Enter Your Email"
            className="bg-transparent px-4 outline-0 md:flex-1 w-full"
          />
          <Button variant="primary" size="sm" className="whitespace-nowrap">
            Sign Up
          </Button>
        </form>
      </div>
    </section>
  );
}
