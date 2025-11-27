import {
  Zap,
  Image,
  Palette,
  Sparkles,
  Shield,
  Clock,
  Layers,
  Settings,
  Users,
  TrendingUp,
  Download,
  Wand2,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { useNavigation } from "../components/Navigation";

const mainFeatures = [
  {
    icon: Zap,
    title: "Мгновенная генерация",
    description:
      "Получайте готовые изображения за считанные секунды благодаря мощным нейросетевым алгоритмам.",
    color: "purple",
  },
  {
    icon: Palette,
    title: "Любой стиль",
    description:
      "От фотореализма до абстракции - создавайте изображения в любом художественном стиле.",
    color: "pink",
  },
  {
    icon: Image,
    title: "Высокое разрешение",
    description:
      "Генерируйте изображения в высоком разрешении, готовые для печати и профессионального использования.",
    color: "blue",
  },
  {
    icon: Sparkles,
    title: "Умные подсказки",
    description:
      "Система автоматически улучшает ваши запросы для получения наилучших результатов.",
    color: "yellow",
  },
  {
    icon: Shield,
    title: "Безопасность",
    description:
      "Все изображения проверяются на соответствие этическим стандартам и правилам использования.",
    color: "green",
  },
  {
    icon: Clock,
    title: "История генераций",
    description: "Сохраняйте и возвращайтесь к своим прошлым работам в любое время.",
    color: "red",
  },
];

const additionalFeatures = [
  {
    icon: Layers,
    title: "Пакетная генерация",
    description: "Создавайте несколько изображений одновременно для экономии времени",
  },
  {
    icon: Settings,
    title: "Тонкая настройка",
    description: "Настраивайте параметры генерации для получения идеального результата",
  },
  {
    icon: Users,
    title: "Командная работа",
    description: "Делитесь проектами и работайте над изображениями совместно",
  },
  {
    icon: TrendingUp,
    title: "Аналитика",
    description: "Отслеживайте популярность ваших работ и получайте статистику",
  },
  {
    icon: Download,
    title: "Массовая выгрузка",
    description: "Скачивайте все ваши изображения одним архивом",
  },
  {
    icon: Wand2,
    title: "Улучшение изображений",
    description: "Автоматическое улучшение качества и детализации ваших работ",
  },
];

export function FeaturesPage() {
  const { navigateTo } = useNavigation();

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; icon: string; hover: string }> = {
      purple: {
        bg: "bg-purple-100",
        icon: "text-purple-600",
        hover: "group-hover:bg-purple-600",
      },
      pink: { bg: "bg-pink-100", icon: "text-pink-600", hover: "group-hover:bg-pink-600" },
      blue: { bg: "bg-blue-100", icon: "text-blue-600", hover: "group-hover:bg-blue-600" },
      yellow: {
        bg: "bg-yellow-100",
        icon: "text-yellow-600",
        hover: "group-hover:bg-yellow-600",
      },
      green: { bg: "bg-green-100", icon: "text-green-600", hover: "group-hover:bg-green-600" },
      red: { bg: "bg-red-100", icon: "text-red-600", hover: "group-hover:bg-red-600" },
    };
    return colors[color] || colors.purple;
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-700 mb-6">
            <Sparkles className="size-4" />
            <span className="text-sm">Мощные возможности</span>
          </div>
          <h1 className="text-4xl md:text-6xl mb-6">Все, что нужно для создания изображений</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Профессиональные инструменты для генерации уникальных изображений с помощью
            искусственного интеллекта
          </p>
        </div>

        {/* Main Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {mainFeatures.map((feature, index) => {
            const Icon = feature.icon;
            const colorClasses = getColorClasses(feature.color);
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-white border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-xl ${colorClasses.bg} ${colorClasses.hover} flex items-center justify-center mb-6 transition-colors duration-300`}
                >
                  <Icon
                    className={`size-7 ${colorClasses.icon} group-hover:text-white transition-colors duration-300`}
                  />
                </div>
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Additional Features */}
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Дополнительные возможности</h2>
            <p className="text-xl text-gray-600">
              Еще больше инструментов для профессиональной работы
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="flex gap-4 p-6 rounded-xl bg-white hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                      <Icon className="size-6 text-purple-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl mb-4">Готовы начать?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Получите доступ ко всем возможностям платформы и создайте свои первые изображения
            прямо сейчас
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-purple-600 hover:bg-gray-100"
              onClick={() => navigateTo("home")}
            >
              Попробовать бесплатно
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              onClick={() => navigateTo("pricing")}
            >
              Посмотреть цены
            </Button>
          </div>
        </div>

        {/* Technical Specs */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl mb-2">99.9%</div>
            <div className="text-gray-600">Время работы</div>
          </div>
          <div>
            <div className="text-4xl mb-2">&lt;3s</div>
            <div className="text-gray-600">Генерация</div>
          </div>
          <div>
            <div className="text-4xl mb-2">10M+</div>
            <div className="text-gray-600">Изображений</div>
          </div>
        </div>
      </div>
    </div>
  );
}