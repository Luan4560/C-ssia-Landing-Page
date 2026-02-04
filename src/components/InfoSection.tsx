import { CardIcon } from "./CardIcon";
import { InfoText } from "./InfoText";
import { Brain, Heart, Lightbulb, Target } from "lucide-react";

const cards = [
  {
    title: "Compreensão dos Pensamentos",
    description:
      "Identificamos padrões de pensamento automáticos que influenciam suas emoções e comportamentos.",
    icon: <Brain color="#FCFAF8" />,
  },
  {
    title: "Regulação Emocional",
    description:
      "Desenvolvemos estratégias para lidar de forma saudável com emoções intensas e desafiadoras.",
    icon: <Heart color="#FCFAF8" />,
  },
  {
    title: "Mudança de Comportamento",
    description:
      "Trabalhamos juntos para substituir comportamentos prejudiciais por alternativas mais adaptativas.",
    icon: <Target color="#FCFAF8" />,
  },
  {
    title: "Novas Perspectivas",
    description:
      "Construímos formas mais flexíveis e realistas de interpretar situações do dia a dia.",
    icon: <Lightbulb color="#FCFAF8" />,
  },
];

export const InfoSection = () => {
  return (
    <section
      id="approach"
      className="w-full bg-[#FCFAF8] min-h-screen md:min-h-0"
    >
      <div className="flex flex-col items-center justify-center gap-4 md:gap-6 py-8 md:py-12 lg:py-16">
        <InfoText
          title="Terapia Cognitivo-Comportamental"
          description="A TCC é uma abordagem terapêutica cientificamente comprovada que trabalha a conexão entre pensamentos, emoções e comportamentos, promovendo mudanças duradouras e significativas."
          badgeText="MINHA ABORDAGEM"
        />

        <div className="w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch justify-center gap-4 md:gap-6 lg:gap-11 py-4 md:py-6 lg:py-8 px-4 md:px-8">
          {cards.map((card) => (
            <CardIcon
              key={card.title}
              title={card.title}
              description={card.description}
              icon={card.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
