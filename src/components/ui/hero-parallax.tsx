"use client";
import React from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  type MotionValue,
  AnimatePresence,
} from "framer-motion";
import clsx from "clsx";

// --- FlipWords Component Logic (No changes needed) ---
export const FlipWords = ({
  words,
  duration = 0.4,
  className,
}: {
  words: string[];
  duration?: number;
  className?: string;
}) => {
  const [currentWord, setCurrentWord] = React.useState(words[0]);

  React.useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i === words.length) {
        i = 0;
      }
      setCurrentWord(words[i]);
    }, 2000);

    return () => clearInterval(interval);
  }, [words]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentWord}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
        transition={{ duration: duration }}
        className={clsx("inline-block relative", className)}
      >
        {currentWord.split("").map((letter, index) => (
          <motion.span
            key={currentWord + index}
            initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              delay: index * 0.08,
              duration: duration,
            }}
            className="inline-block"
          >
            {letter}
          </motion.span>
        ))}
      </motion.div>
    </AnimatePresence>
  );
};


// --- Main HeroParallax Component (FIXED) ---
// ProductCard has been merged into this component to avoid passing non-serializable props.
export const HeroParallax = ({
  products,
}: {
  products: {
    title: string;
    link: string;
    thumbnail: string;
  }[];
}) => {
  const allProducts = [...products, ...products.slice(0, 5)];
  const firstRow = allProducts.slice(0, 5);
  const secondRow = allProducts.slice(5, 10);
  const thirdRow = allProducts.slice(10, 15);

  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };
  const translateX = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1000]), springConfig);
  const translateXReverse = useSpring(useTransform(scrollYProgress, [0, 1], [0, -1000]), springConfig);
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.2], [15, 0]), springConfig);
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.2], [0.2, 1]), springConfig);
  const rotateZ = useSpring(useTransform(scrollYProgress, [0, 0.2], [20, 0]), springConfig);
  const translateY = useSpring(useTransform(scrollYProgress, [0, 0.2], [-600, 300]), springConfig);

  return (
    <div
      ref={ref}
      className="h-[300vh] py-40 overflow-hidden antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header />
      <motion.div style={{ rotateX, rotateZ, translateY, opacity }}>
        {/* First Row */}
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-16 mb-16">
          {firstRow.map((product) => (
            <motion.div
              style={{ x: translateX }} // Use MotionValue directly
              whileHover={{ y: -20 }}
              key={product.title}
              className="group/product h-80 w-[26rem] relative shrink-0"
            >
              <a href={product.link} className="block group-hover/product:shadow-2xl">
                <Image
                  src={product.thumbnail}
                  fill
                  className="object-cover object-left-top absolute h-full w-full inset-0"
                  alt={product.title}
                />
              </a>
              <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-80 bg-black pointer-events-none"></div>
              <h2 className="absolute bottom-4 left-4 opacity-0 group-hover/product:opacity-100 text-white">
                {product.title}
              </h2>
            </motion.div>
          ))}
        </motion.div>
        {/* Second Row */}
        <motion.div className="flex flex-row mb-16 space-x-16">
          {secondRow.map((product) => (
            <motion.div
              style={{ x: translateXReverse }} // Use MotionValue directly
              whileHover={{ y: -20 }}
              key={product.title}
              className="group/product h-80 w-[26rem] relative shrink-0"
            >
              <a href={product.link} className="block group-hover/product:shadow-2xl">
                <Image
                  src={product.thumbnail}
                  fill
                  className="object-cover object-left-top absolute h-full w-full inset-0"
                  alt={product.title}
                />
              </a>
              <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-80 bg-black pointer-events-none"></div>
              <h2 className="absolute bottom-4 left-4 opacity-0 group-hover/product:opacity-100 text-white">
                {product.title}
              </h2>
            </motion.div>
          ))}
        </motion.div>
        {/* Third Row */}
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-16">
          {thirdRow.map((product) => (
            <motion.div
              style={{ x: translateX }} // Use MotionValue directly
              whileHover={{ y: -20 }}
              key={product.title}
              className="group/product h-80 w-[26rem] relative shrink-0"
            >
              <a href={product.link} className="block group-hover/product:shadow-2xl">
                <Image
                  src={product.thumbnail}
                  fill
                  className="object-cover object-left-top absolute h-full w-full inset-0"
                  alt={product.title}
                />
              </a>
              <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-80 bg-black pointer-events-none"></div>
              <h2 className="absolute bottom-4 left-4 opacity-0 group-hover/product:opacity-100 text-white">
                {product.title}
              </h2>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

// --- Header Sub-Component (No changes needed) ---
export const Header = () => {
  const flipWords = ["beautiful", "modern", "functional", "fast"];
  return (
    <div className="max-w-7xl relative py-20 md:py-40 px-4 w-full left-0 top-0 text-left">
      <h1 className="text-5xl md:text-7xl font-bold dark:text-white">
        Building <FlipWords words={flipWords} /> <br />
        Websites & Apps
      </h1>
      <p className="max-w-2xl text-base md:text-xl mt-8 dark:text-neutral-200">
        We are Codiezz—a focused freelance team dedicated to building digital
        products that drive growth and impress your users.
      </p>
    </div>
  );
};
