import { ArrowRight, ShoppingBag, Star } from "lucide-react";

import AnimatedSection from "./AnimatedSection";
import {
  BreadSketch,
  CroissantSketch,
  GrainPattern,
  WheatLeft,
  WheatRight,
} from "./BakeryOrnaments";
import Floating from "./motion/Floating";
import HoverCard from "./motion/HoverCard";
import Button from "./ui/Button";
import Container from "./ui/Container";
import GlassCard from "./ui/GlassCard";

const products = [
  { name: "Roti Manis Premium", category: "Best Seller", price: "Rp8.000" },
  { name: "Croissant Butter", category: "Fresh Daily", price: "Rp15.000" },
  { name: "Donat Coklat", category: "Favorite", price: "Rp9.000" },
  { name: "Roti Sobek", category: "Soft Bread", price: "Rp22.000" },
  { name: "Cake Ulang Tahun", category: "Special Cake", price: "Mulai Rp180.000" },
  { name: "Snack Box", category: "Corporate", price: "Mulai Rp25.000" },
];

export default function Products() {
  return (
    <section
      id="products"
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
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-2xl italic text-[#b87531]">
              Produk Kami
            </p>

            <h2 className="bro-gradient-text mt-3 text-5xl font-black md:text-6xl">
              Fresh Every Day
            </h2>

            <p className="mt-6 leading-9 text-[#6b4a35]">
              Semua produk dibuat setiap hari menggunakan bahan pilihan
              sehingga menghasilkan rasa yang lembut, wangi, dan berkualitas.
            </p>
          </div>
        </AnimatedSection>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {products.map((item, index) => (
            <AnimatedSection key={item.name} delay={index * 0.08}>
              <HoverCard>
                <GlassCard className="bro-card group h-full overflow-hidden">
                  <div className="product-placeholder relative flex h-72 items-center justify-center">
                    <Floating>
                      {index % 2 === 0 ? (
                        <BreadSketch className="w-40 transition duration-500 group-hover:scale-110" />
                      ) : (
                        <CroissantSketch className="w-40 transition duration-500 group-hover:scale-110" />
                      )}
                    </Floating>

                    <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#7a2f08] shadow">
                      ⭐ {item.category}
                    </span>
                  </div>

                  <div className="p-7">
                    <div className="flex text-[#E8B45C]">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          className="fill-current"
                          size={18}
                        />
                      ))}
                    </div>

                    <h3 className="mt-4 text-2xl font-black">{item.name}</h3>

                    <p className="mt-2 text-[#6b4a35]">
                      Dibuat fresh setiap hari dengan kualitas premium.
                    </p>

                    <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-2xl font-black text-[#7a2f08]">
                        {item.price}
                      </span>

                      <Button href="#contact" className="bro-button px-5 py-3">
                        <ShoppingBag className="mr-2" size={18} />
                        Pesan
                      </Button>
                    </div>
                  </div>
                </GlassCard>
              </HoverCard>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.2}>
          <div className="mt-20 text-center">
            <Button href="#contact" className="bro-outline-button">
              Lihat Semua Produk
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}