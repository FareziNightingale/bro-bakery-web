import { Quote, Star } from "lucide-react";

import AnimatedSection from "./AnimatedSection";
import {
  GrainPattern,
  WheatLeft,
} from "./BakeryOrnaments";
import Floating from "./motion/Floating";
import HoverCard from "./motion/HoverCard";
import Container from "./ui/Container";
import GlassCard from "./ui/GlassCard";

const testimonials = [
  {
    name: "Customer BRO Bakery",
    role: "Pelanggan Harian",
    text: "Rotinya lembut, rasanya enak, dan cocok untuk keluarga. Packaging-nya juga terlihat rapi dan premium.",
  },
  {
    name: "Pesanan Snack Box",
    role: "Acara Kantor",
    text: "Snack box datang rapi dan tepat waktu. Cocok untuk acara meeting, gathering, maupun kebutuhan perusahaan.",
  },
  {
    name: "Pelanggan Cake",
    role: "Birthday Cake",
    text: "Cake-nya cantik, rasanya pas, dan tampilannya sesuai untuk acara ulang tahun maupun hadiah spesial.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="premium-bg bakery-pattern relative overflow-hidden py-28"
    >
      <Floating>
        <WheatLeft className="pointer-events-none absolute left-0 top-20 hidden opacity-15 lg:block" />
      </Floating>

      <GrainPattern className="pointer-events-none absolute right-10 bottom-10 hidden opacity-20 lg:block" />

      <Container className="relative z-10">
        <AnimatedSection>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-2xl italic text-[#b87531]">
              Testimoni
            </p>

            <h2 className="bro-gradient-text mt-3 text-5xl font-black md:text-6xl">
              Apa Kata
              <br />
              Pelanggan Kami
            </h2>

            <p className="mt-6 leading-9 text-[#6b4a35]">
              Kepercayaan pelanggan menjadi alasan kami terus menjaga kualitas,
              rasa, pelayanan, dan tampilan setiap produk.
            </p>
          </div>
        </AnimatedSection>

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <AnimatedSection
              key={item.name}
              delay={index * 0.1}
            >
              <HoverCard>
                <GlassCard className="bro-card group relative h-full overflow-hidden p-8">
                  <Quote
                    className="absolute right-7 top-7 text-[#e8b45c]/50 transition-transform duration-300 group-hover:scale-110"
                    size={46}
                  />

                  <div className="flex text-[#e8b45c]">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="fill-current"
                        size={18}
                      />
                    ))}
                  </div>

                  <p className="mt-8 min-h-[150px] leading-8 text-[#6b4a35]">
                    "{item.text}"
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#e8b45c] to-[#7a2f08] text-xl font-black text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                      {item.name.charAt(0)}
                    </div>

                    <div>
                      <h4 className="font-black text-[#3b1f12]">
                        {item.name}
                      </h4>

                      <p className="text-sm font-semibold text-[#a94712]">
                        {item.role}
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