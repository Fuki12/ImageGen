import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Sparkles, Wand2, Loader2 } from "lucide-react";

interface HeroSectionProps {
  onGenerate: (prompt: string) => void;
}

export function HeroSection({ onGenerate }: HeroSectionProps) {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (prompt.trim()) {
      setIsGenerating(true);
      onGenerate(prompt);
      setTimeout(() => {
        setIsGenerating(false);
      }, 2000);
    }
  };

  return (
    <section id="home" className="pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-700 mb-6">
            <Sparkles className="size-4" />
            <span className="text-sm">Powered by AI</span>
          </div>
          <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Создавайте невероятные изображения с помощью AI
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Превратите ваши идеи в потрясающие изображения за секунды. 
            Просто опишите, что хотите увидеть, и наша нейросеть создаст это для вас.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
            <div className="mb-6">
              <label className="block mb-2 text-gray-700">
                Опишите изображение, которое хотите создать
              </label>
              <Textarea
                placeholder="Например: футуристический город на закате, киберпанк стиль, неоновые огни..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-32 resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="flex-1"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="size-5 mr-2 animate-spin" />
                    Генерация...
                  </>
                ) : (
                  <>
                    <Wand2 className="size-5 mr-2" />
                    Сгенерировать изображение
                  </>
                )}
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="text-sm text-gray-500">Попробуйте:</span>
              {[
                "Космический корабль",
                "Фэнтези пейзаж",
                "Абстрактное искусство",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setPrompt(suggestion)}
                  className="text-sm px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
