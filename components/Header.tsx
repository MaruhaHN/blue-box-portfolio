"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/apps", label: "APPS" },
  { href: "/contact", label: "CONTACT" },
];
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 lg:px-12 py-5 text-white">
        {/* ロゴ */}
        <Link
          href="/"
          className="text-xl font-bold tracking-wide"
          onClick={() => setIsOpen(false)}
        >
          YOUR NAME
        </Link>

        {/* PCメニュー */}
        <div className="hidden md:flex items-center gap-8 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-gray-300"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* スマホメニューボタン */}
        <button
          className="md:hidden text-3xl leading-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
        >
         <motion.span
  animate={{
    rotate:isOpen ? 90 : 0
  }}
>
  {isOpen ? "✕" : "☰"}
</motion.span>
        </button>
      </nav>

      {/* スマホメニュー */}
      <AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{
        opacity: 0,
        height: 0,
      }}
      animate={{
        opacity: 1,
        height: "auto",
      }}
      exit={{
        opacity: 0,
        height: 0,
      }}
      transition={{
        duration: 0.3,
      }}
      className="
      md:hidden
      overflow-hidden
      bg-black/95
      backdrop-blur-md
      text-white
      "
    >
      <div className="flex flex-col items-center py-8 gap-6">

        {navItems.map((item,index)=>(
          <motion.div
  key={item.href}
  initial={{
    opacity:0,
    y:-10
  }}
  animate={{
    opacity:1,
    y:0
  }}
  transition={{
    delay:index * 0.05
  }}
>
  <Link
    href={item.href}
    onClick={() => setIsOpen(false)}
  >
    {item.label}
  </Link>
</motion.div>
))}

      </div>
    </motion.div>
  )}
</AnimatePresence>
    </header>
  );
}