import { useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Heart, Download, Eye, Search, SlidersHorizontal } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { downloadImage } from "../utils/downloadImage";
import { toast } from "sonner@2.0.3";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  likes: number;
  views: number;
  category: string;
}

const allImages: GeneratedImage[] = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1758404196311-70c62a445e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwY2l0eSUyMG5lb258ZW58MXx8fHwxNzY0MjIwNjk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    prompt: "Футуристический город с неоновыми огнями",
    likes: 1243,
    views: 5821,
    category: "Фантастика",
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1672084743303-160e622791f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbGFuZHNjYXBlJTIwbW91bnRhaW5zfGVufDF8fHx8MTc2NDE1MjczNHww&ixlib=rb-4.1.0&q=80&w=1080",
    prompt: "Фэнтези пейзаж с горами",
    likes: 892,
    views: 3421,
    category: "Природа",
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1705254613735-1abb457f8a60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMGNvbG9yZnVsfGVufDF8fHx8MTc2NDEyNDc2MHww&ixlib=rb-4.1.0&q=80&w=1080",
    prompt: "Абстрактное искусство в ярких цветах",
    likes: 1567,
    views: 7234,
    category: "Абстракция",
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1632143336480-00b4c0f420f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjByb2JvdHxlbnwxfHx8fDE3NjQyMjA2OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    prompt: "Киберпанк робот",
    likes: 2103,
    views: 9876,
    category: "Фантастика",
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1709408635158-8d735f0395c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMGdhbGF4eSUyMG5lYnVsYXxlbnwxfHx8fDE3NjQxMzUzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    prompt: "Космическая туманность",
    likes: 3421,
    views: 12453,
    category: "Космос",
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1704078541927-7a0da547f730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYXJ0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MTgwNDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    prompt: "Цифровой арт портрет",
    likes: 978,
    views: 4321,
    category: "Портрет",
  },
  {
    id: "7",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1080",
    prompt: "Абстрактная композиция",
    likes: 1654,
    views: 8234,
    category: "Абстракция",
  },
  {
    id: "8",
    url: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1080",
    prompt: "Цифровое искусство",
    likes: 2341,
    views: 10987,
    category: "Абстракция",
  },
  {
    id: "9",
    url: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1080",
    prompt: "Звездное небо над горами",
    likes: 4532,
    views: 18765,
    category: "Природа",
  },
];

export function GalleryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredImages = allImages.filter((image) => {
    const matchesSearch = image.prompt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || image.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["all", ...Array.from(new Set(allImages.map((img) => img.category)))];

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
    <div className="min-h-screen pt-24 pb-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl mb-4">Галерея работ</h1>
          <p className="text-xl text-gray-600">
            Исследуйте тысячи изображений, созданных с помощью искусственного интеллекта
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
              <Input
                placeholder="Поиск по описанию..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SlidersHorizontal className="size-4 mr-2" />
                <SelectValue placeholder="Категория" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все категории</SelectItem>
                {categories
                  .filter((cat) => cat !== "all")
                  .map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 text-center">
            <div className="text-3xl text-purple-600 mb-2">{filteredImages.length}</div>
            <div className="text-gray-600">Изображений</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center">
            <div className="text-3xl text-purple-600 mb-2">
              {filteredImages.reduce((sum, img) => sum + img.likes, 0)}
            </div>
            <div className="text-gray-600">Лайков</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center">
            <div className="text-3xl text-purple-600 mb-2">
              {filteredImages.reduce((sum, img) => sum + img.views, 0)}
            </div>
            <div className="text-gray-600">Просмотров</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center">
            <div className="text-3xl text-purple-600 mb-2">{categories.length - 1}</div>
            <div className="text-gray-600">Категорий</div>
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredImages.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">Изображения не найдены</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image) => (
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
                    <div className="inline-block px-3 py-1 bg-purple-600 text-white text-xs rounded-full mb-3">
                      {image.category}
                    </div>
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
        )}
      </div>
    </div>
  );
}