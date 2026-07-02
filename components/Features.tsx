import { Cake, ChefHat, HeartHandshake, Wheat } from "lucide-react";

import AnimatedSection from "./AnimatedSection";
import { GrainPattern, WheatLeft, WheatRight } from "./BakeryOrnaments";
import Floating from "./motion/Floating";
import HoverCard from "./motion/HoverCard";
import Container from "./ui/Container";
import GlassCard from "./ui/GlassCard";
import SectionTitle from "./ui/SectionTitle";

const features = [
  {
    title: "Bahan Berkualitas",
    desc: "Menggunakan bahan pilihan agar rasa tetap konsisten dan lezat.",
    Icon: Wheat,
  },
  {
    title: "Fresh Setiap Hari",
    desc: "Roti diproduksi setiap hari agar teksturnya lembut dan aromanya harum.",
    Icon: ChefHat,
  },
  {
    title: "Pelayanan Ramah",
    desc: "Kami melayani pesanan harian, acara, kantor, dan keluarga.",
    Icon: HeartHandshake,
  },
  {
    title: "Pesanan Custom",
    desc: "Menerima custom cake, snack box, hampers, dan pesanan besar.",
    Icon: Cake,
  },
];

export default function Features() {
  return (
    <section
      id="services"
      className="premium-bg bakery-pattern relative overflow-hidden py-28"
    >
      <Floating>
        <WheatLeft className="absolute left-0 top-20 hidden opacity-15 lg:block" />
      </Floating>

      <Floating>
        <WheatRight className="absolute right-0 bottom-10 hidden opacity-15 lg:block" />
      </Floating>

      <GrainPattern className="absolute left-1/2 top-10 hidden -translate-x-1/2 opacity-20 lg:block" />

      <Container className="relative z-10">
        <AnimatedSection>
          <SectionTitle
            eyebrow="Kenapa Memilih Kami"
            title="Dibuat Fresh, Disajikan Hangat"
            description="Kami menjaga kualitas dari bahan, proses produksi, hingga produk sampai ke tangan pelanggan."
          />
        </AnimatedSection>

        <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.Icon;

            return (
              <AnimatedSection key={item.title} delay={index * 0.1}>
                <HoverCard>
                  <GlassCard className="bro-card group h-full p-8">
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#f5e2c4] text-[#7a2f08] transition-all duration-300 group-hover:scale-110">
                      <Icon size={38} strokeWidth={2.2} />
                    </div>

                    <h3 className="mt-7 text-2xl font-black">
                      {item.title}
                    </h3>

                    <p className="mt-4 leading-8 text-[#6b4a35]">
                      {item.desc}
                    </p>

                    <div className="mt-8 h-[2px] w-14 bg-[#8b4513] transition-all duration-300 group-hover:w-24" />
                  </GlassCard>
                </HoverCard>
              </AnimatedSection>
            );
          })}
        </div>
      </Container>
    </section>
  );
}