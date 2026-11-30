import { Card } from "@/components/ui/card";
import { Sparkles, ShieldCheck, HeartHandshake, Eye, Award } from "lucide-react";
import { BUSINESS_CONFIG } from "@/data/catalog";

const About = () => {
  const pillars = [
    {
      icon: Eye,
      title: "Visagismo Personalizado",
      description: "No aplicamos plantillas estándar. Cada diseño se calcula según la simetría de tus ojos, cejas y morfología facial.",
    },
    {
      icon: ShieldCheck,
      title: "Higiene & Bioseguridad",
      description: "Herramientas esterilizadas bajo protocolo clínico y materiales descartables para cuidar la salud de tu piel y ojos.",
    },
    {
      icon: Award,
      title: "Productos Premium",
      description: "Adhesivos con registro de baja emisión de vapores, pestañas de seda sintética ultraligera y esmaltes de alta gama.",
    },
    {
      icon: HeartHandshake,
      title: "Atención 1 a 1 Exclusiva",
      description: "Espacio privado y relajante en Galerías de Antaño, diseñado para que disfrutes tu tiempo sin prisas ni interrupciones.",
    },
  ];

  return (
    <section id="about" className="section-padding bg-background border-t border-border/50">
      <div className="container-beauty">

        {/* Main 2-Column Story */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">

          {/* Left Column: Visual Profile Card */}
          <div className="lg:col-span-5 slide-up">
            <div className="card-elegant rounded-3xl p-8 text-center relative overflow-hidden border-border/80">
              <div className="w-48 h-48 mx-auto rounded-full p-2 bg-gradient-to-tr from-primary/30 to-accent mb-6 shadow-xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-card border-2 border-background">
                  <img
                    src="/lovable-uploads/007a4d32-a475-48e1-9871-4470f129c7f9.png"
                    alt={BUSINESS_CONFIG.owner}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <h3 className="font-playfair text-2xl font-bold text-foreground mb-1">
                Estefani
              </h3>
              <p className="text-primary font-medium text-sm mb-4">
                Fundadora & Especialista Máster
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>+7 Años Perfeccionando Miradas</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-7 slide-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-xs font-semibold uppercase tracking-wider text-primary mb-3">
              Detrás del Estudio
            </div>
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Dedicación artesanal, salud y amor por cada detalle.
            </h2>
            <div className="space-y-4 text-muted-foreground text-base leading-relaxed">
              <p>
                R.S Studio nació con un propósito claro: demostrar que los tratamientos de belleza pueden ser duraderos, espectaculares y, sobre todo, respetuosos con la salud de tus pestañas y uñas naturales.
              </p>
              <p>
                A lo largo de más de siete años de práctica continua, he perfeccionado técnicas de extensión pelo a pelo, visagismo en microblading y manicura rusa de alta precisión. Mi compromiso contigo es brindarte una asesoría honesta: nunca te recomendaré un tratamiento que no favorezca la armonía de tu rostro o la salud de tu fibra natural.
              </p>
              <p className="font-medium text-foreground">
                «Tu mirada habla por ti antes de que digas una sola palabra. Mi trabajo es asegurarme de que exprese tu mejor versión.»
              </p>
            </div>
          </div>

        </div>

        {/* Pillars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 slide-up">
          {pillars.map((pillar, index) => (
            <Card
              key={index}
              className="card-elegant rounded-2xl p-6 text-center hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 mx-auto mb-5 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <pillar.icon className="w-7 h-7" />
              </div>
              <h4 className="font-playfair font-bold text-lg mb-2 text-foreground">
                {pillar.title}
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
