import { useState } from "react";
import { HeroSection } from "../components/HeroSection";
import { Gallery } from "../components/Gallery";
import { Features } from "../components/Features";
import { toast } from "sonner@2.0.3";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  likes: number;
  views: number;
}

export function HomePage() {
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);

  const handleGenerate = (prompt: string) => {
    // Simulate image generation
    toast.success("Изображение успешно сгенерировано!", {
      description: "Проверьте галерею ниже",
    });

    // Add a mock generated image to the gallery
    const newImage: GeneratedImage = {
      id: Date.now().toString(),
      url: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1080",
      prompt: prompt,
      likes: 0,
      views: 0,
    };

    setGeneratedImages((prev) => [newImage, ...prev]);

    // Scroll to gallery after a short delay
    setTimeout(() => {
      const gallerySection = document.querySelector("#gallery");
      if (gallerySection) {
        gallerySection.scrollIntoView({ behavior: "smooth" });
      }
    }, 500);
  };

  return (
    <>
      <HeroSection onGenerate={handleGenerate} />
      <Gallery generatedImages={generatedImages} />
      <Features />
    </>
  );
}
