import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, Download, Eye } from "lucide-react";
import { Button } from "./ui/button";
import { downloadImage } from "../utils/downloadImage";
import { toast } from "sonner@2.0.3";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  likes: number;
  views: number;
}

interface GalleryProps {
  generatedImages: GeneratedImage[];
}

export function Gallery({ generatedImages }: GalleryProps) {
  const defaultImages: GeneratedImage[] = [
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1758404196311-70c62a445e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwY2l0eSUyMG5lb258ZW58MXx8fHwxNzY0MjIwNjk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      prompt: "Футуристический город с неоновыми огнями",
      likes: 1243,
      views: 5821,
    },
    {
      id: "2",
      url: "https://images.unsplash.com/photo-1672084743303-160e622791f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbGFuZHNjYXBlJTIwbW91bnRhaW5zfGVufDF8fHx8MTc2NDE1MjczNHww&ixlib=rb-4.1.0&q=80&w=1080",
      prompt: "Фэнтези пейзаж с горами",
      likes: 892,
      views: 3421,
    },
    {
      id: "3",
      url: "https://images.unsplash.com/photo-1705254613735-1abb457f8a60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMGNvbG9yZnVsfGVufDF8fHx8MTc2NDEyNDc2MHww&ixlib=rb-4.1.0&q=80&w=1080",
      prompt: "Абстрактное искусство в ярких цветах",
      likes: 1567,
      views: 7234,
    },
    {
      id: "4",
      url: "https://images.unsplash.com/photo-1632143336480-00b4c0f420f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjByb2JvdHxlbnwxfHx8fDE3NjQyMjA2OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      prompt: "Киберпанк робот",
      likes: 2103,
      views: 9876,
    },
    {
      id: "5",
      url: "https://images.unsplash.com/photo-1709408635158-8d735f0395c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMGdhbGF4eSUyMG5lYnVsYXxlbnwxfHx8fDE3NjQxMzUzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      prompt: "Космическая туманность",
      likes: 3421,
      views: 12453,
    },
    {
      id: "6",
      url: "https://images.unsplash.com/photo-1704078541927-7a0da547f730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYXJ0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MTgwNDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      prompt: "Цифровой арт портрет",
      likes: 978,
      views: 4321,
    },
  ];

  const allImages = [...generatedImages, ...defaultImages];

  const handleDownload = async (imageUrl: string, prompt: string) => {
    const filename = `${prompt.slice(0, 30).replace(/\s+/g, "-")}.jpg`;
    const success = await downloadImage(imageUrl, filename);
    
    if (success) {
      toast.success("Изображение успешно загружено!");
    } else {
      toast.error("Не удалось загрузить изображение");
    }
  };

  return (
    <section id="gallery" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4">Галерея работ</h2>
          <p className="text-xl text-gray-600">
            Вдохновитесь работами, созданными нашей нейросетью
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allImages.map((image) => (
            <div
              key={image.id}
              className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="aspect-square overflow-hidden">
                <ImageWithFallback
                  src={image.url}
                  alt={image.prompt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white mb-4">{image.prompt}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-white text-sm">
                      <div className="flex items-center gap-1">
                        <Heart className="size-4" />
                        <span>{image.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="size-4" />
                        <span>{image.views}</span>
                      </div>
                    </div>
                    
                    <Button 
                      size="sm" 
                      variant="secondary"
                      onClick={() => handleDownload(image.url, image.prompt)}
                    >
                      <Download className="size-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}