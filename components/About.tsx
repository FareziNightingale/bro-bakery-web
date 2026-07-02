import { Award, HeartHandshake, Sparkles } from "lucide-react";

import { ChefHatSketch, GrainPattern, WheatLeft } from "./BakeryOrnaments";
import Floating from "./motion/Floating";
import HoverCard from "./motion/HoverCard";
import MotionWrapper from "./motion/MotionWrapper";
import Container from "./ui/Container";
import GlassCard from "./ui/GlassCard";

export default function About() {
  return (
    <section id="about" className="premium-bg relative overflow-hidden py-28">
      <Floating>
        <WheatLeft className="pointer-events-none absolute left-0 bottom-10 hidden opacity-15 lg:block" />
      </Floating>

      <GrainPattern className="pointer-events-none absolute right-10 top-20 hidden opacity-20 lg:block" />

      <Container className="relative z-10 grid items-center gap-14 lg:grid-cols-2">
        <MotionWrapper>
          <p className="font-serif text-2xl italic text-[#b87531]">
            Tentang BRO Bakery
          </p>

          <h2 className="bro-gradient-text mt-3 text-5xl font-black leading-tight md:text-6xl">
            Roti Premium
            <br />
            dengan Rasa
            <br />
            Rumahan.
          </h2>

          <p className="mt-7 max-w-xl leading-9 text-[#6b4a35]">
            BRO Bakery hadir untuk memberikan pilihan roti dan cake yang fresh,
            lembut, dan berkualitas. Setiap produk dibuat dengan bahan pilihan,
            tampilan menarik, serta rasa yang cocok untuk dinikmati setiap hari.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            <MotionWrapper delay={0.1}>
              <HoverCard>
                <GlassCard className="bro-card p-5">
                  <Sparkles className="text-[#a94712]" />
                  <h4 className="mt-4 font-black">Fresh</h4>
                  <p className="mt-2 text-sm leading-6 text-[#6b4a35]">
                    Dibuat baru agar rasa tetap maksimal.
                  </p>
                </GlassCard>
              </HoverCard>
            </MotionWrapper>

            <MotionWrapper delay={0.2}>
              <HoverCard>
                <GlassCard className="bro-card p-5">
                  <Award className="text-[#a94712]" />
                  <h4 className="mt-4 font-black">Premium</h4>
                  <p className="mt-2 text-sm leading-6 text-[#6b4a35]">
                    Bahan pilihan untuk kualitas terbaik.
                  </p>
                </GlassCard>
              </HoverCard>
            </MotionWrapper>

            <MotionWrapper delay={0.3}>
              <HoverCard>
                <GlassCard className="bro-card p-5">
                  <HeartHandshake className="text-[#a94712]" />
                  <h4 className="mt-4 font-black">Amanah</h4>
                  <p className="mt-2 text-sm leading-6 text-[#6b4a35]">
                    Cocok untuk keluarga dan acara.
                  </p>
                </GlassCard>
              </HoverCard>
            </MotionWrapper>
          </div>
        </MotionWrapper>

        <MotionWrapper delay={0.2}>
          <HoverCard>
            <GlassCard className="bro-card relative overflow-hidden p-6">
              <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#fff2dc] via-[#ffd9a3] to-[#c8752d] p-8">
                <GrainPattern className="absolute right-6 top-6 opacity-25" />
                <WheatLeft className="absolute bottom-0 left-0 opacity-20" />

                <div className="relative z-10 flex h-full min-h-[460px] flex-col items-center justify-center text-center">
                  <Floating>
                    <ChefHatSketch className="drop-shadow-xl" />
                  </Floating>

                  <h3 className="mt-8 text-4xl font-black text-[#3b1f12]">
                    Dibuat dengan
                    <br />
                    Cinta & Kualitas
                  </h3>

                  <p className="mx-auto mt-5 max-w-sm leading-8 text-[#5b3522]">
                    Setiap roti diproses dengan teliti untuk menjaga tekstur,
                    aroma, dan rasa terbaik.
                  </p>

                  <div className="mt-8 rounded-full bg-white/70 px-6 py-3 text-sm font-black text-[#7a2f08] shadow">
                    BRO Bakery Since 2026
                  </div>
                </div>
              </div>
            </GlassCard>
          </HoverCard>
        </MotionWrapper>
      </Container>
    </section>
  );
}