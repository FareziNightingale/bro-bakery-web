"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

const menus = [
  { label: "Home", href: "#home" },
  { label: "Tentang", href: "#about" },
  { label: "Layanan", href: "#services" },
  { label: "Produk", href: "#products" },
  { label: "Galeri", href: "#gallery" },
  { label: "Kontak", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      let current = "#home";

      menus.forEach((menu) => {
        const section = document.querySelector(menu.href);

        if (!section) return;

        const top = (section as HTMLElement).offsetTop - 130;
        const bottom = top + (section as HTMLElement).offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
          current = menu.href;
        }
      });

      setActive(current);
    };

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[999] px-4 py-4">
      <motion.div
        animate={{
          scale: scrolled ? 0.98 : 1,
        }}
        transition={{
          duration: 0.25,
        }}
        className={`mx-auto max-w-7xl rounded-[28px] border backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "border-[#ead8c2] bg-[#fffaf1]/95 shadow-[0_18px_60px_rgba(59,31,18,0.18)]"
            : "border-[#ead8c2]/60 bg-[#fffaf1]/80 shadow-[0_10px_30px_rgba(59,31,18,0.10)]"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3 md:px-8">
          <a href="#home">
            <motion.div whileHover={{ scale: 1.05 }}>
              <Image
                src="/images/logo-bro.png"
                alt="BRO Bakery"
                width={90}
                height={90}
                priority
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? "h-14" : "h-16 md:h-20"
                }`}
              />
            </motion.div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {menus.map((menu) => (
              <a
                key={menu.href}
                href={menu.href}
                className={`group relative text-sm font-black transition ${
                  active === menu.href
                    ? "text-[#7a2f08]"
                    : "text-[#3b1f12] hover:text-[#7a2f08]"
                }`}
              >
                {menu.label}

                <span
                  className={`absolute -bottom-2 left-0 h-[3px] rounded-full bg-[#c8752d] transition-all duration-300 ${
                    active === menu.href
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            ))}
          </nav>

          <motion.a
            whileHover={{
              scale: 1.04,
            }}
            whileTap={{
              scale: 0.96,
            }}
            href="https://wa.me/6282246364552"
            target="_blank"
            rel="noopener noreferrer"
            className="bro-button hidden items-center gap-2 md:flex"
          >
            <MessageCircle size={18} />
            Pesan via WhatsApp
          </motion.a>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-2xl bg-[#7a2f08] p-3 text-white transition hover:bg-[#8d3609] lg:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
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
                duration: 0.25,
              }}
              className="overflow-hidden border-t border-[#ead8c2] lg:hidden"
            >
              <div className="flex flex-col gap-2 p-5">
                {menus.map((menu) => (
                  <a
                    key={menu.href}
                    href={menu.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-2xl px-4 py-3 font-bold transition ${
                      active === menu.href
                        ? "bg-[#f5e2c4] text-[#7a2f08]"
                        : "hover:bg-[#f5e2c4]"
                    }`}
                  >
                    {menu.label}
                  </a>
                ))}

                <a
                  href="https://wa.me/6282246364552"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bro-button mt-2 text-center"
                >
                  Pesan via WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}