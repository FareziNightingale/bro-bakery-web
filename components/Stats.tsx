"use client";

import { Cake, Heart, Sparkles, Wheat } from "lucide-react";

import AnimatedSection from "./AnimatedSection";
import HoverCard from "./motion/HoverCard";
import Container from "./ui/Container";
import GlassCard from "./ui/GlassCard";

const stats = [
  {
    value: "100%",
    label: "Fresh Setiap Hari",
    Icon: Sparkles,
  },
  {
    value: "Premium",
    label: "Bahan Pilihan",
    Icon: Wheat,
  },
  {
    value: "Custom",
    label: "Cake & Snack Box",
    Icon: Cake,
  },
  {
    value: "Homemade",
    label: "Dibuat Dengan Cinta",
    Icon: Heart,
  },
];

export default function Stats() {
  return (
    <section className="relative z-10 -mt-10 px-4 pb-20">
      <Container>
        <AnimatedSection>
          <GlassCard className="bro-card grid gap-4 p-5 md:grid-cols-2 lg:grid-cols-4 md:p-7">
            {stats.map((item, index) => {
              const Icon = item.Icon;

              return (
                <AnimatedSection key={item.label} delay={index * 0.08}>
                  <HoverCard>
                    <div className="group flex h-full items-center gap-5 rounded-3xl p-5 transition hover:bg-white hover:shadow-xl">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#f5e2c4] text-[#7a2f08] transition group-hover:scale-110">
                        <Icon size={30} strokeWidth={2.5} />
                      </div>

                      <div>
                        <p className="text-2xl font-black text-[#3b1f12] md:text-3xl">
                          {item.value}
                        </p>

                        <p className="mt-1 text-sm text-[#6b4a35]">
                          {item.label}
                        </p>

                        <div className="mt-3 h-[2px] w-10 bg-[#8b4513] transition-all duration-300 group-hover:w-16" />
                      </div>
                    </div>
                  </HoverCard>
                </AnimatedSection>
              );
            })}
          </GlassCard>
        </AnimatedSection>
      </Container>
    </section>
  );
}