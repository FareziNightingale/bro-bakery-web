"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import AnimatedSection from "./AnimatedSection";
import Floating from "./motion/Floating";
import HoverCard from "./motion/HoverCard";
import {
  GrainPattern,
  WheatLeft,
  WheatRight,
} from "./BakeryOrnaments";

import Container from "./ui/Container";
import GlassCard from "./ui/GlassCard";
import SectionTitle from "./ui/SectionTitle";

const faqs = [
  {
    q: "Apakah BRO Bakery menerima pre-order?",
    a: "Ya. Kami menerima pre-order untuk roti, cake, snack box, hampers, hingga pesanan dalam jumlah besar.",
  },
  {
    q: "Apakah produk dibuat fresh setiap hari?",
    a: "Ya. Seluruh produk diproduksi setiap hari menggunakan bahan pilihan sehingga kualitas dan kesegarannya tetap terjaga.",
  },
  {
    q: "Apakah bisa pesan custom cake?",
    a: "Bisa. Anda dapat memesan custom cake sesuai tema, ukuran, dan kebutuhan acara melalui WhatsApp kami.",
  },
  {
    q: "Apakah menerima pesanan untuk acara kantor?",
    a: "Tentu. Kami melayani snack box, coffee break, meeting, seminar, gathering, hingga catering bakery.",
  },
  {
    q: "Bagaimana cara melakukan pemesanan?",
    a: "Pemesanan dapat dilakukan langsung melalui WhatsApp atau datang ke toko BRO Bakery.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="premium-bg bakery-pattern relative overflow-hidden py-28">
      <Floating>
        <WheatLeft className="absolute left-0 top-20 hidden opacity-15 lg:block" />
      </Floating>

      <Floating>
        <WheatRight className="absolute right-0 bottom-10 hidden opacity-15 lg:block" />
      </Floating>

      <GrainPattern className="absolute right-10 top-12 hidden opacity-20 lg:block" />

      <Container className="relative z-10 max-w-4xl">
        <AnimatedSection>
          <SectionTitle
            eyebrow="FAQ"
            title="Pertanyaan yang Sering Diajukan"
          />
        </AnimatedSection>

        <div className="mt-14 space-y-5">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <AnimatedSection
                key={item.q}
                delay={index * 0.08}
              >
                <HoverCard>
                  <GlassCard className="bro-card overflow-hidden">
                    <button
                      onClick={() =>
                        setOpenIndex(isOpen ? null : index)
                      }
                      className="flex w-full items-center justify-between p-7 text-left"
                    >
                      <h3 className="text-xl font-black text-[#3b1f12]">
                        {item.q}
                      </h3>

                      <ChevronDown
                        size={24}
                        className={`transition duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        isOpen
                          ? "max-h-60 px-7 pb-7"
                          : "max-h-0"
                      }`}
                    >
                      <p className="leading-8 text-[#6b4a35]">
                        {item.a}
                      </p>
                    </div>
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