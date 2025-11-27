import { Zap, Image, Palette, Sparkles, Shield, Clock } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Мгновенная генерация",
    description: "Получайте готовые изображения за считанные секунды благодаря мощным нейросетевым алгоритмам.",
  },
  {
    icon: Palette,
    title: "Любой стиль",
    description: "От фотореализма до абстракции - создавайте изображения в любом художественном стиле.",
  },
  {
    icon: Image,
    title: "Высокое разрешение",
    description: "Генерируйте изображения в высоком разрешении, готовые для печати и профессионального использования.",
  },
  {
    icon: Sparkles,
    title: "Умные подсказки",
    description: "Система автоматически улучшает ваши запросы для получения наилучших результатов.",
  },
  {
    icon: Shield,
    title: "Безопасность",
    description: "Все изображения проверяются на соответствие этичес��им стандартам и правилам использования.",
  },
  {
    icon: Clock,
    title: "История генераций",
    description: "Сохраняйте и возвращайтесь к своим прошлым работам в любое время.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Возможности платформы</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Мощные инструменты для создания уникальных изображений с помощью искусственного интеллекта
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-white border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors duration-300">
                  <Icon className="size-7 text-purple-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl mb-4">
            Готовы создать свое первое изображение?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Начните бесплатно и получите 10 генераций в подарок
          </p>
          <button className="px-8 py-4 bg-white text-purple-600 rounded-xl hover:bg-gray-100 transition-colors">
            Начать создавать
          </button>
        </div>
      </div>
    </section>
  );
}
