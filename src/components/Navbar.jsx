import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { navLinks } from "../data/homepageData"

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Top announcement bar */}
      <div className="mx-4 mt-2 rounded-full bg-[#9ef2de] px-4 py-1.5 text-center text-[10px] font-bold tracking-[0.01em] text-black sm:mx-5 sm:text-[11px]">
        🚨 The Category Leaderboard - Live Now 🚨
      </div>

      {/* Main desktop/mobile navigation */}
      <header className="absolute inset-x-0 top-10 z-40">
        <div className="mx-auto flex h-16 w-full max-w-[1460px] items-center justify-between px-4 lg:px-8">
          <a href="#" className="whitespace-nowrap text-[40px] font-medium tracking-[-0.025em] text-white">
            Rise at Seven
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="whitespace-nowrap text-[14px] font-semibold tracking-[-0.005em] text-white transition-opacity hover:opacity-75"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="whitespace-nowrap rounded-full bg-white px-7 py-2.5 text-[14px] font-semibold tracking-[-0.01em] text-black transition-opacity hover:opacity-85"
            >
              Get In Touch ↗
            </a>
          </nav>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center text-white md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation menu"
          >
            <div className="space-y-1.5">
              <span className="block h-[2px] w-6 bg-white"></span>
              <span className="block h-[2px] w-6 bg-white"></span>
              <span className="block h-[2px] w-6 bg-white"></span>
            </div>
          </button>
        </div>
      </header>

      {/* Animated mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 p-8 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="text-[22px] font-black uppercase tracking-[-0.02em] text-white">
                Menu
              </span>
              <button
                type="button"
                className="text-[32px] leading-none text-white"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                ×
              </button>
            </div>

            <motion.nav
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="mt-14 flex flex-col gap-6"
            >
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-[28px] font-bold uppercase tracking-[-0.02em] text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex w-fit rounded-full bg-[#e7ff00] px-6 py-3 text-[14px] font-bold uppercase tracking-[0.03em] text-black"
              >
                Get in touch
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
