import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2 } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

const Gallery = () => {
  // Sample gallery items - in a real app this would come from a backend
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([
    {
      id: 1,
      title: "Extensiones Volumen Ruso",
      category: "Pestañas",
      image: "/placeholder-work1.jpg",
      description: "Trabajo de extensiones con técnica de volumen ruso para mirada dramática"
    },
    {
      id: 2,
      title: "Microblading Natural",
      category: "Cejas",
      image: "/placeholder-work2.jpg",
      description: "Microblading con diseño natural que realza la forma natural de las cejas"
    },
    {
      id: 3,
      title: "Nail Art Floral",
      category: "Uñas",
      image: "/placeholder-work3.jpg",
      description: "Diseño floral delicado con técnica de nail art profesional"
    },
    {
      id: 4,
      title: "Pestañas Clásicas",
      category: "Pestañas",
      image: "/placeholder-work4.jpg",
      description: "Extensiones clásicas para un look natural y elegante"
    },
    {
      id: 5,
      title: "Uñas Acrílicas Elegantes",
      category: "Uñas",
      image: "/placeholder-work5.jpg",
      description: "Uñas acrílicas con acabado elegante y duradero"
    },
    {
      id: 6,
      title: "Cejas Perfectas",
      category: "Cejas",
      image: "/placeholder-work6.jpg",
      description: "Diseño y microblading para cejas perfectamente definidas"
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const categories = ["Todos", "Pestañas", "Uñas", "Cejas"];

  const filteredItems = selectedCategory === "Todos" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    const colors = {
      "Pestañas": "bg-pink-soft text-pink-deep",
      "Uñas": "bg-accent text-accent-foreground", 
      "Cejas": "bg-primary/10 text-primary"
    };
    return colors[category as keyof typeof colors] || "bg-muted text-muted-foreground";
  };

  const handleAddWork = () => {
    // In a real app, this would open a modal to add new work
    alert("Funcionalidad para agregar trabajos - próximamente");
  };

  const handleEditWork = (id: number) => {
    // In a real app, this would open an edit modal
    alert(`Editar trabajo con ID: ${id} - próximamente`);
  };

  const handleDeleteWork = (id: number) => {
    // In a real app, this would show a confirmation dialog
    if (confirm("¿Estás segura de que quieres eliminar este trabajo?")) {
      setGalleryItems(prev => prev.filter(item => item.id !== id));
    }
  };

  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="container-beauty">
        {/* Header */}
        <div className="text-center mb-16 slide-up">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Galería de Trabajos
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-dark mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Descubre algunos de nuestros trabajos más destacados y déjate inspirar
          </p>
        </div>

        {/* Admin Controls */}
        <div className="flex justify-center mb-8">
          <Button onClick={handleAddWork} className="btn-beauty">
            <Plus className="w-4 h-4 mr-2" />
            Agregar Trabajo
          </Button>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground scale-105"
                  : "bg-muted hover:bg-accent text-muted-foreground hover:text-accent-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="card-elegant border-0 overflow-hidden group">
              {/* Image */}
              <div className="aspect-square bg-gradient-to-br from-pink-soft to-accent relative overflow-hidden">
                {/* Placeholder for actual image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-primary font-medium">Imagen del Trabajo</span>
                </div>
                
                {/* Overlay with actions */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleEditWork(item.id)}
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDeleteWork(item.id)}
                    className="bg-red-500/80 hover:bg-red-500 text-white"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <Badge className={`${getCategoryColor(item.category)} border-0`}>
                    {item.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <div className="card-elegant rounded-2xl p-8 max-w-md mx-auto">
              <h3 className="font-playfair text-2xl font-semibold mb-4 text-foreground">
                No hay trabajos en esta categoría
              </h3>
              <p className="text-muted-foreground mb-6">
                Selecciona otra categoría o agrega un nuevo trabajo
              </p>
              <Button onClick={handleAddWork} className="btn-beauty">
                <Plus className="w-4 h-4 mr-2" />
                Agregar Trabajo
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;