import { CardIcon } from "./CardIcon";
import { InfoText } from "./InfoText";
import { Brain, Heart, Lightbulb, Target } from "lucide-react";

const cards = [
  {
    title: "Compreensão dos Pensamentos",
    description:
      "Identificamos padrões depensamento automáticos queinfluenciam suas emoções ecomportamentos.",
    icon: <Brain color="#FCFAF8" />,
  },
  {
    title: "Regulação Emocional",
    description:
      "Desenvolvemos estratégias parlidar de forma saudável comemoções intensas e desafiadoras.",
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
    <section className="w-full bg-[#FCFAF8]">
      <div className=" flex flex-col items-center justify-center gap-4 py-8">
        <InfoText
          title="Terapia Cognitivo-Comportamental"
          description="A TCC é uma abordagem terapêutica cientificamente comprovada que trabalha a conexão entre pensamentos, emoções e comportamentos, promovendo mudanças duradouras e significativas."
          badgeText="MINHA ABORDAGEM"
        />

        <div className="w-max- grid grid-cols-4 items-center justify-center gap-11 py-8 ">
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
