import { Camera, Sparkles } from "lucide-react";

import AnimatedSection from "./AnimatedSection";
import {
  BreadSketch,
  CroissantSketch,
  GrainPattern,
  WheatRight,
} from "./BakeryOrnaments";
import Floating from "./motion/Floating";
import HoverCard from "./motion/HoverCard";
import Container from "./ui/Container";
import GlassCard from "./ui/GlassCard";

const galleryItems = [
  {
    title: "Roti Fresh",
    label: "Fresh Bread",
    size: "md:col-span-2",
  },
  {
    title: "Cake Premium",
    label: "Custom Cake",
    size: "",
  },
  {
    title: "Snack Box",
    label: "Event Package",
    size: "",
  },
  {
    title: "Hampers Bakery",
    label: "Gift Package",
    size: "md:col-span-2",
  },
  {
    title: "Croissant",
    label: "Butter Pastry",
    size: "",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="premium-bg bakery-pattern relative overflow-hidden py-28"
    >
      <Floating>
        <WheatRight className="pointer-events-none absolute right-0 top-16 hidden opacity-15 lg:block" />
      </Floating>

      <GrainPattern className="pointer-events-none absolute bottom-10 left-10 hidden opacity-20 lg:block" />

      <Container className="relative z-10">
        <AnimatedSection>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-2xl italic text-[#b87531]">
              Galeri BRO Bakery
            </p>

            <h2 className="bro-gradient-text mt-3 text-5xl font-black md:text-6xl">
              Tampilan Premium,
              <br />
              Rasa Istimewa
            </h2>

            <p className="mt-6 leading-9 text-[#6b4a35]">
              Area galeri ini menggunakan placeholder premium yang siap
              diganti dengan foto produk asli BRO Bakery kapan saja.
            </p>
          </div>
        </AnimatedSection>

        <div className="mt-16 grid gap-7 md:grid-cols-3">
          {galleryItems.map((item, index) => (
            <AnimatedSection
              key={item.title}
              delay={index * 0.08}
            >
              <HoverCard>
                <GlassCard
                  className={`bro-card group relative h-full overflow-hidden p-4 ${item.size}`}
                >
                  <div className="product-placeholder relative flex min-h-[380px] items-center justify-center rounded-[1.8rem]">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3b1f12]/45 via-transparent to-transparent" />

                    <div className="absolute right-6 top-8 z-10 opacity-70 transition duration-500 group-hover:scale-110">
                      <Floating>
                        {index % 2 === 0 ? (
                          <BreadSketch className="w-32 md:w-36" />
                        ) : (
                          <CroissantSketch className="w-32 md:w-36" />
                        )}
                      </Floating>
                    </div>

                    <div className="absolute left-6 top-6 z-20 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-black text-[#7a2f08] shadow-lg">
                      <Camera size={14} />
                      Foto Produk
                    </div>

                    <div className="absolute bottom-7 left-7 right-7 z-20">
                      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-xs font-bold text-white backdrop-blur-md">
                        <Sparkles size={14} />
                        {item.label}
                      </div>

                      <h3 className="text-2xl font-black leading-tight text-white md:text-3xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 max-w-sm text-sm leading-7 text-white/90">
                        Placeholder premium yang siap diganti dengan foto produk
                        asli BRO Bakery.
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </HoverCard>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}