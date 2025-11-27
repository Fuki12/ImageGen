import { Check, Sparkles, Zap, Crown } from "lucide-react";
import { Button } from "../components/ui/button";
import { useState } from "react";
import { useNavigation } from "../components/Navigation";

const plans = [
  {
    name: "Бесплатный",
    price: "0",
    period: "навсегда",
    description: "Отлично подходит для начинающих",
    icon: Sparkles,
    color: "gray",
    features: [
      "10 генераций в месяц",
      "Разрешение до 512x512",
      "Базовые стили",
      "Сохранение истории на 7 дней",
      "Доступ к галерее",
    ],
    limitations: [
      "Водяной знак на изображениях",
      "Стандартная скорость генерации",
    ],
  },
  {
    name: "Про",
    price: "990",
    period: "в месяц",
    description: "Для профессионалов и творческих проектов",
    icon: Zap,
    color: "purple",
    popular: true,
    features: [
      "500 генераций в месяц",
      "Разрешение до 1024x1024",
      "Все стили и фильтры",
      "Безлимитная история",
      "Приоритетная генерация",
      "Без водяных знаков",
      "Пакетная генерация (до 10)",
      "API доступ",
      "Email поддержка",
    ],
  },
  {
    name: "Бизнес",
    price: "4990",
    period: "в месяц",
    description: "Для команд и коммерческого использования",
    icon: Crown,
    color: "yellow",
    features: [
      "Безлимитные генерации",
      "Разрешение до 2048x2048",
      "Все Pro возможности",
      "Командная работа (до 10 человек)",
      "Белый лейбл",
      "Персональный менеджер",
      "Приоритетная поддержка 24/7",
      "Расширенный API",
      "Аналитика и отчеты",
      "SLA 99.9%",
    ],
  },
];

const faqs = [
  {
    question: "Можно ли изменить тариф?",
    answer:
      "Да, вы можете изменить тариф в любое время. При повышении тарифа изменения вступают в силу сразу, при понижении - с начала следующего платежного периода.",
  },
  {
    question: "Что будет с неиспользованными генерациями?",
    answer:
      "Неиспользованные генерации не переносятся на следующий месяц. Каждый месяц баланс обнуляется.",
  },
  {
    question: "Есть ли корпоративные тарифы?",
    answer:
      "Да, для крупных компаний мы предлагаем индивидуальные решения. Свяжитесь с нами для обсуждения.",
  },
  {
    question: "Можно ли использовать изображения коммерчески?",
    answer:
      "На платных тарифах вы получаете полные права на использование созданных изображений в коммерческих целях.",
  },
];

export function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");
  const { navigateTo } = useNavigation();

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      gray: { bg: "bg-gray-100", text: "text-gray-600", border: "border-gray-200" },
      purple: { bg: "bg-purple-600", text: "text-white", border: "border-purple-600" },
      yellow: { bg: "bg-yellow-100", text: "text-yellow-700", border: "border-yellow-200" },
    };
    return colors[color] || colors.gray;
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl mb-6">Выберите свой тариф</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Начните с бесплатного тарифа или выберите план, который подходит вашим потребностям
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-2 bg-gray-100 rounded-full">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-6 py-2 rounded-full transition-colors ${
                billingPeriod === "monthly"
                  ? "bg-white shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Ежемесячно
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`px-6 py-2 rounded-full transition-colors relative ${
                billingPeriod === "yearly"
                  ? "bg-white shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Ежегодно
              <span className="absolute -top-2 -right-2 px-2 py-0.5 bg-green-500 text-white text-xs rounded-full">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const colorClasses = getColorClasses(plan.color);
            const yearlyPrice =
              plan.price !== "0" ? Math.round(Number(plan.price) * 12 * 0.8).toString() : "0";
            const displayPrice = billingPeriod === "yearly" ? yearlyPrice : plan.price;
            const displayPeriod = billingPeriod === "yearly" ? "в год" : plan.period;

            return (
              <div
                key={index}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? "bg-gradient-to-b from-purple-50 to-white border-2 border-purple-600 shadow-xl"
                    : "bg-white border border-gray-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-purple-600 text-white text-sm rounded-full">
                    Популярный
                  </div>
                )}

                <div className="mb-6">
                  <div
                    className={`inline-flex p-3 rounded-xl ${colorClasses.bg} ${colorClasses.text} mb-4`}
                  >
                    <Icon className="size-6" />
                  </div>
                  <h3 className="text-2xl mb-2">{plan.name}</h3>
                  <p className="text-gray-600">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl">{displayPrice}</span>
                    {plan.price !== "0" && <span className="text-2xl">₽</span>}
                  </div>
                  <div className="text-gray-600">{displayPeriod}</div>
                </div>

                <Button
                  className={`w-full mb-8 ${
                    plan.popular
                      ? "bg-purple-600 hover:bg-purple-700"
                      : "bg-gray-900 hover:bg-gray-800"
                  }`}
                  size="lg"
                  onClick={() => navigateTo("home")}
                >
                  {plan.price === "0" ? "Начать бесплатно" : "Выбрать план"}
                </Button>

                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                  {plan.limitations?.map((limitation, i) => (
                    <div key={`limit-${i}`} className="flex items-start gap-3 opacity-60">
                      <span className="text-gray-500">{limitation}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-center mb-12">Частые вопросы</h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-xl mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl md:text-3xl mb-4">Нужно что-то особенное?</h3>
          <p className="text-xl text-gray-600 mb-8">
            Свяжитесь с нами для обсуждения индивидуальных условий
          </p>
          <Button size="lg" variant="outline">
            Связаться с отделом продаж
          </Button>
        </div>
      </div>
    </div>
  );
}
