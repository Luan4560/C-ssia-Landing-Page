import { MapPin, TvMinimal } from "lucide-react";
import { InfoText } from "./InfoText";
import { ServiceCard } from "./ServiceCard";

const badgesText = [
  "Ansiedade e Pânico",
  "Depressão",
  "Relacionamentos",
  "Autoestima",
  "Estresse e Burnout",
  "Luto",
  "Fobias",
  "Desenvolvimento Pessoal",
];

export const HelpSection = () => {
  return (
    <section
      id="services"
      className="w-full bg-[#F7F6F2] min-h-screen md:min-h-0"
    >
      <div className="flex flex-col items-center justify-center gap-4 md:gap-6 py-8 md:py-12">
        <InfoText
          badgeText="SERVIÇOS"
          title="Como Posso Ajudar"
          description="Ofereço atendimento psicológico adaptado às suas necessidades, seja online ou presencial, com foco no seu bem-estar."
        />

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-16 w-full max-w-7xl px-4 md:px-8">
          <ServiceCard isOnline icon={<TvMinimal color="#FCFAF8" />} />
          <ServiceCard icon={<MapPin color="#FCFAF8" />} />
        </div>

        <div className="flex items-center justify-center flex-col w-full max-w-4xl px-4 md:px-8">
          <h5 className="text-lg md:text-xl lg:text-2xl text-[#29303D] font-bold mt-12 md:mt-16 mb-4 md:mb-6">
            Áreas de Atuação
          </h5>

          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {badgesText.map((text) => (
              <div
                key={text}
                className="px-3 md:px-4 py-1.5 md:py-2 rounded-3xl border border-[#E7E2DA] text-center bg-[#FCFAF8]"
              >
                <p className="text-xs md:text-sm text-[#29303D] whitespace-nowrap">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
