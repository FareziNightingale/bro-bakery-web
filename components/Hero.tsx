import { ArrowRight, Cake, ShoppingBag, Sparkles, Wheat } from "lucide-react";
import Image from "next/image";

import { BreadSketch, GrainPattern, WheatLeft, WheatRight } from "./BakeryOrnaments";
import Floating from "./motion/Floating";
import MotionWrapper from "./motion/MotionWrapper";
import Button from "./ui/Button";
import Container from "./ui/Container";
import GlassCard from "./ui/GlassCard";

export default function Hero() {
  return (
    <section
      id="home"
      className="premium-bg bakery-pattern relative min-h-screen overflow-hidden pb-20 pt-32"
    >
      <Floating>
        <WheatLeft className="pointer-events-none absolute left-0 top-28 hidden opacity-20 lg:block" />
      </Floating>

      <Floating>
        <WheatRight className="pointer-events-none absolute bottom-20 right-0 hidden opacity-20 lg:block" />
      </Floating>

      <BreadSketch className="pointer-events-none absolute right-10 top-28 hidden opacity-20 xl:block" />
      <GrainPattern className="pointer-events-none absolute bottom-10 left-1/2 hidden -translate-x-1/2 opacity-20 lg:block" />

      <Container className="relative z-10 grid items-center gap-16 lg:grid-cols-2">
        <MotionWrapper>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#7a2f08]/15 bg-white/60 px-5 py-3 text-sm font-bold text-[#7a2f08] shadow-sm">
            <Sparkles className="h-4 w-4 fill-[#e8b45c] text-[#e8b45c]" />
            Bakery Premium di Kalideres Jakarta Barat
          </div>

          <h1 className="bro-gradient-text mt-8 max-w-3xl text-5xl font-black leading-tight md:text-7xl">
            Roti Fresh,
            <br />
            Cake Premium,
            <br />
            Snack Box.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-9 text-[#5b3522] md:text-lg">
            BRO Bakery & Cake hadir di Tegal Alur, Kalideres, Jakarta Barat
            dengan roti fresh, cake ulang tahun, snack box, hampers, dan produk
            bakery premium untuk keluarga, acara, maupun kebutuhan bisnis.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="#products" className="bro-button">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Lihat Produk
            </Button>

            <Button href="#contact" className="bro-outline-button">
              Pesan Sekarang
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4">
            <MotionWrapper delay={0.12}>
              <GlassCard className="bro-card p-5 text-center">
                <Sparkles className="mx-auto text-[#7a2f08]" />
                <h3 className="mt-3 text-xl font-black text-[#7a2f08]">
                  Fresh
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#6b4a35]">
                  Setiap Hari
                </p>
              </GlassCard>
            </MotionWrapper>

            <MotionWrapper delay={0.22}>
              <GlassCard className="bro-card p-5 text-center">
                <Wheat className="mx-auto text-[#7a2f08]" />
                <h3 className="mt-3 text-xl font-black text-[#7a2f08]">
                  Premium
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#6b4a35]">
                  Bahan Pilihan
                </p>
              </GlassCard>
            </MotionWrapper>

            <MotionWrapper delay={0.32}>
              <GlassCard className="bro-card p-5 text-center">
                <Cake className="mx-auto text-[#7a2f08]" />
                <h3 className="mt-3 text-xl font-black text-[#7a2f08]">
                  Custom
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#6b4a35]">
                  Cake & Box
                </p>
              </GlassCard>
            </MotionWrapper>
          </div>
        </MotionWrapper>

        <MotionWrapper delay={0.2}>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-[#e8b45c]/30 blur-3xl" />

            <GlassCard className="bro-card relative overflow-hidden p-5">
              <div className="product-placeholder flex min-h-[520px] items-center justify-center rounded-[2rem]">
                <div className="relative z-10 flex flex-col items-center justify-center text-center">
                  <div className="relative h-52 w-52 rounded-full bg-white/20 shadow-[0_20px_60px_rgba(0,0,0,.18)] ring-1 ring-white/30 backdrop-blur-md">
                    <Image
                      src="/images/logo-bro-1.png"
                      alt="Logo BRO Bakery & Cake Kalideres Jakarta Barat"
                      fill
                      priority
                      sizes="208px"
                      className="object-contain p-2"
                    />
                  </div>

                  <h2 className="mt-8 text-5xl font-black text-white drop-shadow-lg">
                    BRO Bakery
                  </h2>

                  <div className="mt-4 inline-flex items-center rounded-full bg-white/20 px-5 py-2 text-sm font-bold text-white backdrop-blur-md">
                    Fresh • Premium • Homemade
                  </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="bro-glass absolute -bottom-6 left-6 hidden max-w-xs p-5 md:block">
              <p className="text-sm font-bold text-[#7a2f08]">
                Opening Soon
              </p>
              <h4 className="mt-1 text-xl font-black">
                BRO Bakery & Cake
              </h4>
              <p className="mt-2 text-sm text-[#6b4a35]">
                Segera hadir di Tegal Alur, Kalideres, Jakarta Barat.
              </p>
            </GlassCard>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}