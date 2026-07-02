import Image from "next/image";
import {
  ArrowUp,
  Camera,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import AnimatedSection from "./AnimatedSection";
import { GrainPattern, WheatLeft, WheatRight } from "./BakeryOrnaments";
import Floating from "./motion/Floating";
import Container from "./ui/Container";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Tentang", href: "#about" },
  { name: "Produk", href: "#products" },
  { name: "Galeri", href: "#gallery" },
  { name: "Kontak", href: "#contact" },
];

const products = ["Roti Manis", "Cake", "Snack Box", "Hampers", "Croissant"];

export default function Footer() {
  return (
    <footer className="premium-bg bakery-pattern relative overflow-hidden pt-24">
      <Floating>
        <WheatLeft className="pointer-events-none absolute left-0 top-10 hidden opacity-15 lg:block" />
      </Floating>

      <Floating>
        <WheatRight className="pointer-events-none absolute right-0 bottom-20 hidden opacity-15 lg:block" />
      </Floating>

      <GrainPattern className="pointer-events-none absolute left-1/2 top-10 hidden -translate-x-1/2 opacity-20 lg:block" />

      <Container className="relative z-10">
        <AnimatedSection>
          <div className="bro-card grid gap-10 p-8 md:p-12 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
            <div>
              <a href="#home" className="inline-flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-[#7a2f08]/10">
                  <Image
                    src="/images/logo-bro-1.png"
                    alt="Logo BRO Bakery"
                    fill
                    priority
                    sizes="64px"
                    className="object-contain p-2"
                  />
                </div>

                <div>
                  <h2 className="text-3xl font-black text-[#3b1f12]">
                    BRO Bakery
                  </h2>
                  <p className="text-sm font-semibold text-[#a94712]">
                    Fresh • Premium • Homemade
                  </p>
                </div>
              </a>

              <p className="mt-6 max-w-md leading-8 text-[#6b4a35]">
                BRO Bakery menghadirkan roti, cake, snack box, dan hampers
                dengan kualitas premium untuk keluarga, acara, dan kebutuhan
                bisnis.
              </p>

              <div className="mt-7 flex gap-3">
                <a
                  href="https://wa.me/6282246364552"
                  aria-label="WhatsApp BRO Bakery"
                  title="WhatsApp BRO Bakery"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#7a2f08] shadow transition hover:-translate-y-1"
                >
                  <MessageCircle size={20} />
                </a>

                <a
                  href="#"
                  aria-label="Instagram BRO Bakery"
                  title="Instagram BRO Bakery"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#7a2f08] shadow transition hover:-translate-y-1"
                >
                  <Camera size={20} />
                </a>

                <a
                  href="mailto:brobakery@email.com"
                  aria-label="Email BRO Bakery"
                  title="Email BRO Bakery"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#7a2f08] shadow transition hover:-translate-y-1"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-[#3b1f12]">Navigasi</h3>

              <div className="mt-6 space-y-4">
                {quickLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block font-semibold text-[#6b4a35] transition hover:translate-x-1 hover:text-[#7a2f08]"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-[#3b1f12]">Produk</h3>

              <div className="mt-6 space-y-4">
                {products.map((item) => (
                  <a
                    key={item}
                    href="#products"
                    className="block font-semibold text-[#6b4a35] transition hover:translate-x-1 hover:text-[#7a2f08]"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-[#3b1f12]">Kontak</h3>

              <div className="mt-6 space-y-5">
                <div className="flex gap-4">
                  <MapPin className="mt-1 shrink-0 text-[#7a2f08]" size={20} />
                  <p className="leading-7 text-[#6b4a35]">
                    Alamat toko nanti di sini
                  </p>
                </div>

                <div className="flex gap-4">
                  <Clock3 className="mt-1 shrink-0 text-[#7a2f08]" size={20} />
                  <p className="leading-7 text-[#6b4a35]">07.00 - 21.00 WIB</p>
                </div>

                <div className="flex gap-4">
                  <Phone className="mt-1 shrink-0 text-[#7a2f08]" size={20} />
                  <p className="leading-7 text-[#6b4a35]">0812-3456-7890</p>
                </div>
              </div>

              <a
                href="#home"
                aria-label="Kembali ke atas"
                title="Kembali ke atas"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#7a2f08] px-5 py-3 text-sm font-black text-white shadow-lg transition hover:-translate-y-1"
              >
                <ArrowUp size={18} />
                Back to Top
              </a>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <div className="py-8 text-center text-sm font-semibold text-[#6b4a35]">
            © 2026 BRO Bakery. All Rights Reserved.
          </div>
        </AnimatedSection>
      </Container>
    </footer>
  );
}