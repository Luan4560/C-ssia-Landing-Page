import { DepoimentsCard } from "./DepoimentsCard";
import { InfoText } from "./InfoText";

const depoitments = [
  {
    description:
      "A Cássia me ajudou a superar uma fase muito difícil de ansiedade. Sua abordagem acolhedora e profissional fez toda a diferença na minha recuperação.",
    name: "Mariana S.",
    timePatiented: "Paciente há 1 ano",
  },
  {
    description:
      "Encontrei na terapia com a Cássia ferramentas práticas para lidar com o estresse do trabalho. Hoje tenho mais qualidade de vida e equilíbrio emocional.",
    name: "Lucas M.",
    timePatiented: "Paciente há 8 meses",
  },
  {
    description:
      "O atendimento online é excelente! Mesmo à distância, me sinto completamente acolhida e as sessões são muito produtivas.",
    name: "Ana P.",
    timePatiented: "Paciente há 6 meses",
  },
];

export const DepoimentsSection = () => {
  return (
    <section className="w-full bg-[#FCFAF8] mt-10">
      <div className="flex flex-col items-center justify-center gap-4 py-8">
        <InfoText
          title="O Que Dizem Meus Pacientes"
          description="Histórias reais de transformação e crescimento pessoal."
          badgeText="DEPOIMENTOS"
        />

        <div className="w-max flex items-center justify-center gap-11 py-8 ">
          {depoitments.map((depoiment) => (
            <DepoimentsCard
              key={depoiment.description}
              text={depoiment.description}
              timePatiented={depoiment.timePatiented}
              patientName={depoiment.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
