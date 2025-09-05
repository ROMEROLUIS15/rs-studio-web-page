// import { Card } from "@/components/ui/card";
// import { Eye, Palette, Sparkles } from "lucide-react";

// const Services = () => {
//   const services = [
//     {
//       icon: Eye,
//       title: "Pestañas",
//       description: "Extensiones de pestañas, lifting y tinte para una mirada impactante",
//       features: [
//         "Extensiones clásicas",
//         "Volumen ruso",
//         "Lifting de pestañas",
//         "Tinte natural"
//       ],
//       image: "/placeholder-lashes.jpg"
//     },
//     {
//       icon: Palette,
//       title: "Uñas",
//       description: "Manicura profesional, uñas acrílicas y diseños únicos",
//       features: [
//         "Manicura clásica",
//         "Uñas acrílicas",
//         "Gel polish",
//         "Nail art personalizado"
//       ],
//       image: "/placeholder-nails.jpg"
//     },
//     {
//       icon: Sparkles,
//       title: "Microblading",
//       description: "Cejas perfectas con técnica de microblading semi-permanente",
//       features: [
//         "Microblading",
//         "Diseño de cejas",
//         "Retoque anual",
//         "Asesoramiento personalizado"
//       ],
//       image: "/placeholder-brows.jpg"
//     }
//   ];

//   return (
//     <section id="services" className="section-padding beauty-gradient">
//       <div className="container-beauty">
//         {/* Header */}
//         <div className="text-center mb-16 slide-up">
//           <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-foreground">
//             Nuestros Servicios
//           </h2>
//           <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-dark mx-auto mb-8"></div>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
//             Descubre nuestros tratamientos especializados diseñados para realzar tu belleza natural
//           </p>
//         </div>

//         {/* Services Grid */}
//         <div className="grid lg:grid-cols-3 gap-8">
//           {services.map((service, index) => (
//             <Card key={index} className="card-elegant border-0 overflow-hidden group hover:scale-105 transition-all duration-300">
//               {/* Service Image Placeholder */}
//               <div className="h-64 bg-gradient-to-br from-pink-soft to-accent flex items-center justify-center relative overflow-hidden">
//                 <service.icon className="w-20 h-20 text-primary group-hover:scale-110 transition-transform duration-300" />
//                 <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300"></div>
//               </div>
              
//               {/* Service Content */}
//               <div className="p-8">
//                 <h3 className="font-playfair text-2xl font-semibold mb-4 text-foreground">
//                   {service.title}
//                 </h3>
//                 <p className="text-muted-foreground mb-6 leading-relaxed">
//                   {service.description}
//                 </p>
                
//                 {/* Features List */}
//                 <ul className="space-y-2">
//                   {service.features.map((feature, featureIndex) => (
//                     <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
//                       <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
//                       {feature}
//                     </li>
//                   ))}
//                 </ul>
                
//                 {/* CTA */}
//                 <div className="mt-6 pt-6 border-t border-border">
//                   <button className="btn-beauty w-full">
//                     Consultar Precio
//                   </button>
//                 </div>
//               </div>
//             </Card>
//           ))}
//         </div>

//         {/* Bottom CTA */}
//         <div className="text-center mt-16 slide-up">
//           <div className="card-elegant rounded-2xl p-8 max-w-2xl mx-auto">
//             <h3 className="font-playfair text-3xl font-semibold mb-4 text-foreground">
//               ¿Lista para tu transformación?
//             </h3>
//             <p className="text-muted-foreground mb-6 leading-relaxed">
//               Agenda tu cita y descubre cómo podemos realzar tu belleza natural con nuestros tratamientos profesionales.
//             </p>
//             <button 
//               onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
//               className="btn-beauty text-lg"
//             >
//               Agendar Cita
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Services;

import { Card } from "@/components/ui/card";
import { Eye, Palette, Sparkles } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Eye,
      title: "Pestañas",
      description: "Extensiones de pestañas, lifting y tinte para una mirada impactante",
      features: [
        "Extensiones clásicas",
        "Volumen ruso",
        "Lifting de pestañas",
        "Tinte natural"
      ],
      image: "/pestañas.jpeg"
    },
    {
      icon: Palette,
      title: "Uñas",
      description: "Manicura profesional, uñas acrílicas y diseños únicos",
      features: [
        "Manicura clásica",
        "Uñas acrílicas",
        "Gel polish",
        "Nail art personalizado"
      ],
      image: "/uñas 1.jpeg"
    },
    {
      icon: Sparkles,
      title: "Microblading",
      description: "Cejas perfectas con técnica de microblading semi-permanente",
      features: [
        "Microblading",
        "Diseño de cejas",
        "Retoque anual",
        "Asesoramiento personalizado"
      ],
      image: "/pestañas 3.jpeg"
    }
  ];

  return (
    <section id="services" className="section-padding beauty-gradient">
      <div className="container-beauty">
        {/* Header */}
        <div className="text-center mb-16 slide-up">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Nuestros Servicios
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-dark mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Descubre nuestros tratamientos especializados diseñados para realzar tu belleza natural
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="card-elegant border-0 overflow-hidden group hover:scale-105 transition-all duration-300">
              {/* Service Image */}
              <div className="h-64 relative overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent group-hover:from-black/20 transition-all duration-300"></div>
                <div className="absolute top-4 left-4">
                  <service.icon className="w-8 h-8 text-white drop-shadow-lg" />
                </div>
              </div>
              
              {/* Service Content */}
              <div className="p-8">
                <h3 className="font-playfair text-2xl font-semibold mb-4 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                {/* Features List */}
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {/* CTA */}
                <div className="mt-6 pt-6 border-t border-border">
                  <button className="btn-beauty w-full">
                    Consultar Precio
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 slide-up">
          <div className="card-elegant rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="font-playfair text-3xl font-semibold mb-4 text-foreground">
              ¿Lista para tu transformación?
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Agenda tu cita y descubre cómo podemos realzar tu belleza natural con nuestros tratamientos profesionales.
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-beauty text-lg"
            >
              Agendar Cita
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;