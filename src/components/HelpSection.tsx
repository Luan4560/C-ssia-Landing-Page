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
    <section className="w-full bg-[#F7F6F2] mt-10">
      <div className=" flex flex-col items-center justify-center gap-4 py-8">
        <InfoText
          badgeText="SERVIÇOS"
          title="Como Posso Ajudar"
          description="Ofereço atendimento psicológico adaptado às suas necessidades, seja online ou presencial, com foco no seu bem-estar."
        />

        <div className="flex gap-16">
          <ServiceCard isOnline icon={<TvMinimal color="#FCFAF8" />} />
          <ServiceCard icon={<MapPin color="#FCFAF8" />} />
        </div>

        <div className="flex items-center justify-center flex-col">
          <h5 className="text-[20px] text-[#29303D] font-bold mt-16">
            Áreas de Atuação
          </h5>

          <div>
            {badgesText.map((text) => (
              <div
                key={text}
                className="px-2.5 py-1 rounded-3xl border border-[#E7E2DA] text-center bg-[#FCFAF8] w-max mt-4 mr-4 inline-block"
              >
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
