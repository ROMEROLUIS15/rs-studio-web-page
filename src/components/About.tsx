import { Card } from "@/components/ui/card";
import { Heart, Award, Users, Sparkles } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Heart,
      title: "Pasión por la Belleza",
      description: "Cada tratamiento lo realizamos con amor y dedicación, cuidando cada detalle para resaltar tu belleza natural."
    },
    {
      icon: Award,
      title: "Experiencia Profesional",
      description: "Años de experiencia en el sector de la estética, con formación continua en las últimas técnicas y tendencias."
    },
    {
      icon: Users,
      title: "Atención Personalizada",
      description: "Cada cliente es único. Nos adaptamos a tus necesidades y preferencias para conseguir el resultado perfecto."
    },
    {
      icon: Sparkles,
      title: "Productos de Calidad",
      description: "Utilizamos únicamente productos premium y materiales de la más alta calidad para garantizar resultados excepcionales."
    }
  ];

  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-beauty">
        {/* Header */}
        <div className="text-center mb-16 slide-up">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Sobre mí
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-dark mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Soy una profesional apasionada por la belleza y el bienestar. Mi misión es ayudarte a sentirte 
            segura y radiante, realzando tu belleza natural con técnicas profesionales y un toque personal.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Story */}
          <div className="slide-up">
            <h3 className="font-playfair text-3xl font-semibold mb-6 text-foreground">
              Mi Historia
            </h3>
            <div className="space-y-4 text-muted-foreground">
              <p className="leading-relaxed">
                Con más de 7 años de experiencia en el mundo de la estética, he dedicado mi carrera 
                a perfeccionar el arte del microblading, el diseño de pestañas y el cuidado de uñas.
              </p>
              <p className="leading-relaxed">
                Cada día me levanto emocionada por ayudar a mis clientas a descubrir su mejor versión. 
                Creo firmemente que la belleza va más allá de lo superficial: es una forma de expresión, 
                de confianza y de amor propio.
              </p>
              <p className="leading-relaxed">
                Mi compromiso es brindarte una experiencia única, donde te sientas cómoda, escuchada 
                y completamente satisfecha con los resultados. Tu sonrisa al final de cada sesión es 
                mi mayor recompensa.
              </p>
            </div>
          </div>

          {/* Placeholder for photo */}
          <div className="slide-up">
            <div className="card-elegant rounded-2xl p-8 text-center">
              <div className="w-48 h-48 mx-auto bg-gradient-to-br from-pink-soft to-accent rounded-full mb-6 flex items-center justify-center">
                <Sparkles className="w-20 h-20 text-primary" />
              </div>
              <h4 className="font-playfair text-2xl font-semibold mb-2">Tu Especialista</h4>
              <p className="text-muted-foreground">
                Certificada en las mejores técnicas de belleza
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="card-elegant border-0 p-6 text-center hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-lg mb-3 text-foreground">
                {feature.title}
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;