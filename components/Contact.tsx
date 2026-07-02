import {
  Camera,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import AnimatedSection from "./AnimatedSection";
import { GrainPattern, WheatRight } from "./BakeryOrnaments";
import Floating from "./motion/Floating";
import HoverCard from "./motion/HoverCard";
import Button from "./ui/Button";
import Container from "./ui/Container";
import GlassCard from "./ui/GlassCard";

const contactItems = [
  {
    icon: <MapPin className="text-[#7a2f08]" />,
    title: "Alamat",
    content: (
      <>
        BRO Bakery & Cake
        <br />
        VPH8+H8R, RT.5/RW.11
        <br />
        Tegal Alur, Kalideres
        <br />
        Jakarta Barat 11820
      </>
    ),
  },
  {
    icon: <Clock3 className="text-[#7a2f08]" />,
    title: "Jam Operasional",
    content: (
      <>
        Senin - Minggu
        <br />
        07.00 - 21.00 WIB
      </>
    ),
  },
  {
    icon: <Camera className="text-[#7a2f08]" />,
    title: "Instagram",
    content: "@brobakery",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="premium-bg relative overflow-hidden py-28">
      <Floating>
        <WheatRight className="pointer-events-none absolute right-0 top-16 hidden opacity-15 lg:block" />
      </Floating>

      <GrainPattern className="pointer-events-none absolute bottom-10 left-10 hidden opacity-20 lg:block" />

      <Container className="relative z-10 grid gap-14 lg:grid-cols-2">
        <AnimatedSection>
          <p className="font-serif text-2xl italic text-[#b87531]">
            Hubungi Kami
          </p>

          <h2 className="bro-gradient-text mt-3 text-5xl font-black">
            Kami Siap
            <br />
            Melayani Anda
          </h2>

          <p className="mt-7 max-w-xl leading-9 text-[#6b4a35]">
            Untuk pemesanan roti, snack box, cake ulang tahun, hampers maupun
            pesanan partai besar silakan menghubungi BRO Bakery melalui
            WhatsApp.
          </p>

          <div className="mt-10 space-y-5">
            {contactItems.map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.1}>
                <HoverCard>
                  <GlassCard className="bro-card flex items-start gap-5 p-5">
                    <div className="mt-1 shrink-0">{item.icon}</div>

                    <div>
                      <h4 className="font-bold">{item.title}</h4>
                      <p className="mt-1 leading-7 text-[#6b4a35]">
                        {item.content}
                      </p>
                    </div>
                  </GlassCard>
                </HoverCard>
              </AnimatedSection>
            ))}
          </div>

          <Button
            href="https://wa.me/6282246364552"
            className="bro-button mt-10"
          >
            <Phone className="mr-2 h-5 w-5" />
            Hubungi WhatsApp
          </Button>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <HoverCard>
            <GlassCard className="bro-card overflow-hidden p-4">
              <div className="overflow-hidden rounded-[2rem] shadow-xl">
                <iframe
                  title="Lokasi BRO Bakery & Cake"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.0716208632366!2d106.7158125!3d-6.121062499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a0399674f9fc1%3A0xf82394129ee32381!2sBRO%20Bakery%20%26%20Cake!5e0!3m2!1sid!2sid!4v1782973623666!5m2!1sid!2sid"
                  width="100%"
                  height="620"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="block h-[620px] w-full"
                />
              </div>
            </GlassCard>
          </HoverCard>
        </AnimatedSection>
      </Container>

      <a
        href="https://wa.me/6282246364552"
        aria-label="Chat BRO Bakery via WhatsApp"
        title="Chat BRO Bakery via WhatsApp"
        className="float-wa fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:-translate-y-1"
      >
        <MessageCircle size={32} />
      </a>
    </section>
  );
}