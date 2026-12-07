import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MessageCircle, Sparkles, ShieldCheck, Eye, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUSINESS_CONFIG } from "@/data/catalog";
import { openWhatsAppBooking } from "@/lib/whatsapp";
import Tilt3DCard from "@/components/Tilt3DCard";

const PILLARS = [
  {
    icon: Eye,
    title: "Visagismo calculado",
    detail: "Medimos proporción facial, inclinación ocular y textura antes de elegir pigmento o curvatura.",
  },
  {
    icon: ShieldCheck,
    title: "Bioseguridad clínica",
    detail: "Instrumental esterilizado en autoclave, descartables sellados y pigmentos orgánicos certificados.",
  },
  {
    icon: HeartHandshake,
    title: "Salud de tu fibra natural",
    detail: "Nunca aplicamos pesos o técnicas que comprometan la salud de tu pestaña o ceja biológica.",
  },
];

const About = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [portraitAvailable, setPortraitAvailable] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [-16, 20]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative section-padding scroll-mt-20 bg-obsidian text-white overflow-hidden"
    >
      {/* Aura cálida dorada */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-0 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-gold/12 blur-[140px] pointer-events-none"
      />

      <div className="container-beauty relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Columna izquierda: Retrato profesional 3D con Parallax al scrollear */}
          <div className="lg:col-span-5">
            <motion.div style={{ y: portraitY }} className="relative max-w-md mx-auto">
              <Tilt3DCard intensity={9} className="rounded-3xl">
                <div className="aspect-[3/4] w-full rounded-3xl overflow-hidden border border-white/15 bg-[#1B140E] relative shadow-[0_32px_70px_-15px_rgba(0,0,0,0.75)]">
                  {portraitAvailable ? (
                    <img
                      src="/estefani.jpg"
                      alt={`${BUSINESS_CONFIG.owner} — Fundadora y especialista máster de R.S Studio's`}
                      onError={() => setPortraitAvailable(false)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 pb-24 bg-gradient-to-b from-[#231910] to-[#120D09] text-center space-y-5">
                      <div className="w-28 h-28 mx-auto rounded-3xl overflow-hidden border border-gold/50 p-1.5 bg-white shadow-xl">
                        <img
                          src="/lovable-uploads/007a4d32-a475-48e1-9871-4470f129c7f9.png"
                          alt={BUSINESS_CONFIG.owner}
                          className="w-full h-full object-cover rounded-2xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <p className="font-display font-semibold text-2xl text-white">
                          {BUSINESS_CONFIG.owner}
                        </p>
                        <p className="text-xs font-medium text-gold">
                          Master Artist · Visagismo &amp; Mirada
                        </p>
                        <p className="text-xs text-white/60 max-w-[230px] mx-auto leading-relaxed">
                          Retrato profesional de estudio listo para exhibir en cabina.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Pie iOS cristal sobre el retrato */}
                  <div className="absolute inset-x-4 bottom-4 z-20 p-4 rounded-2xl bg-[#120D09]/80 backdrop-blur-xl border border-white/15 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display font-semibold text-xl text-white">
                        {BUSINESS_CONFIG.owner}
                      </p>
                      <p className="text-xs text-gold">
                        Fundadora · +7 años en cabina
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-white">
                      <Sparkles className="w-3 h-3 text-gold" />
                      <span>1 a 1</span>
                    </span>
                  </div>
                </div>
              </Tilt3DCard>

              {/* Chip flotante parallax independiente */}
              <motion.div
                style={{ y: badgeY }}
                className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#1D150F]/90 backdrop-blur-xl border border-gold/35 shadow-2xl absolute -top-4 -right-4 z-30"
              >
                <span className="w-2 h-2 rounded-full bg-gold" />
                <div className="text-left">
                  <span className="text-[10px] text-white/60 block leading-none">Experiencia real</span>
                  <span className="text-xs font-semibold text-white">+7 años perfeccionando miradas</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Columna derecha: Narrativa + Tarjetas modernas de cristal */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="space-y-4"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-gold">
                <span className="w-5 h-px bg-gold" />
                La especialista detrás del estudio
              </span>
              <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] tracking-[-0.03em] text-white">
                Cada rostro pide una proporción distinta; no repetimos moldes.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="space-y-4 text-white/75 text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              <p>
                Durante más de siete años en cabina, he dedicado mi práctica al microblading, la colocación estratégica de extensiones pelo a pelo y la manicura rusa de acabado limpio en Mérida.
              </p>
              <p className="text-gold font-medium border-l-2 border-gold/60 pl-4 py-0.5">
                «Tu mirada habla antes de que digas una palabra; nuestro trabajo es que exprese tu mejor versión sin verse artificial.»
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              {PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-gold/45 backdrop-blur-md space-y-2.5 transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-gold/15 text-gold flex items-center justify-center">
                    <pillar.icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-semibold text-base text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-white/65 leading-relaxed">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="w-fit">
              <Button
                onClick={() => openWhatsAppBooking({ source: "direct" })}
                className="btn-beauty h-12 px-7 text-sm inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Consultar disponibilidad con Estefani</span>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
