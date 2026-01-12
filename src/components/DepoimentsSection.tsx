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
    <section id="depoiments" className="w-full bg-[#FCFAF8] mt-8 md:mt-10 min-h-screen md:min-h-0">
      <div className="flex flex-col items-center justify-center gap-4 md:gap-6 py-8 md:py-12">
        <InfoText
          title="O Que Dizem Meus Pacientes"
          description="Histórias reais de transformação e crescimento pessoal."
          badgeText="DEPOIMENTOS"
        />

        {/* Mobile: Scroll horizontal */}
        <div className="w-full md:hidden overflow-x-auto pb-4 px-4">
          <div className="flex gap-4 min-w-max">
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

        {/* Desktop: Grid responsivo */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 items-stretch justify-center gap-6 lg:gap-8 xl:gap-11 w-full max-w-7xl px-4 md:px-8 py-4 md:py-8">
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
