import { ArrowRight, MessageCircle, ShoppingBag } from "lucide-react";

import {
  BreadSketch,
  GrainPattern,
  WheatLeft,
  WheatRight,
} from "./BakeryOrnaments";
import Floating from "./motion/Floating";
import AnimatedSection from "./AnimatedSection";
import Button from "./ui/Button";
import Container from "./ui/Container";

export default function CTA() {
  return (
    <section className="premium-bg bakery-pattern relative overflow-hidden py-28">
      <Floating>
        <WheatLeft className="absolute left-0 top-10 hidden opacity-15 lg:block" />
      </Floating>

      <Floating>
        <WheatRight className="absolute right-0 bottom-10 hidden opacity-15 lg:block" />
      </Floating>

      <GrainPattern className="absolute left-1/2 top-12 hidden -translate-x-1/2 opacity-20 lg:block" />

      <Container className="relative z-10">
        <AnimatedSection>
          <div className="bro-card relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#fff5e8] via-[#ffe6be] to-[#f3c176] p-10 shadow-2xl md:p-16">
            <div className="absolute -right-8 -top-8 opacity-20">
              <Floating>
                <BreadSketch className="w-72" />
              </Floating>
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-2">
              <AnimatedSection delay={0.1}>
                <span className="inline-flex items-center rounded-full bg-white px-5 py-2 text-sm font-bold text-[#7a2f08] shadow">
                  🥐 Fresh Every Day
                </span>

                <h2 className="mt-6 text-5xl font-black leading-tight text-[#3b1f12] md:text-6xl">
                  Siap Menikmati
                  <br />
                  Roti Premium?
                </h2>

                <p className="mt-6 max-w-xl leading-9 text-[#5b3522]">
                  Pesan sekarang untuk kebutuhan keluarga, ulang tahun, meeting,
                  snack box, hampers, maupun pesanan dalam jumlah besar.
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Button href="#products" className="bro-button">
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Lihat Produk
                  </Button>

                  <Button href="#contact" className="bro-outline-button">
                    Hubungi Kami
                    <ArrowRight className="ml-2" size={18} />
                  </Button>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.25}>
                <div className="flex justify-center">
                  <div className="relative flex h-80 w-80 items-center justify-center rounded-full bg-gradient-to-br from-white to-[#ffe6be] shadow-2xl">
                    <div className="absolute h-60 w-60 rounded-full border border-[#e8b45c]/40" />
                    <div className="absolute h-44 w-44 rounded-full border border-[#e8b45c]/25" />

                    <Floating>
                      <MessageCircle size={90} className="text-[#25D366]" />
                    </Floating>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}