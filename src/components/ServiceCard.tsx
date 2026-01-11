import { Check } from "lucide-react";
interface ServiceCardProps {
  icon: React.ReactNode;
  isOnline?: boolean;
}

export const ServiceCard = ({ icon, isOnline }: ServiceCardProps) => {
  return (
    <div className=" w-140 rounded-xl p-8 bg-[#FCFAF8] shadow-sm flex flex-col gap-4 mt-10 ">
      <div className="w-12 h-12 rounded-2xl bg-[#568F73] flex items-center justify-center">
        {icon}
      </div>
      <h4 className="text-[#29303D] font-bold"> Atendimento Online </h4>
      <p>
        Sessões por videoconferência em plataforma segura. Ideal para quem busca
        flexibilidade e conforto do próprio lar.
      </p>
      <ul className="flex flex-col gap-4">
        <li className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full bg-[#568F73]/10 flex items-center justify-center">
            <Check className="text-[#568F73]" />
          </div>
          Sessões de 50 minutos
        </li>

        <li className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-[#568F73]/10 flex items-center justify-center">
            <Check className="text-[#568F73]" />
          </div>
          {isOnline ? "Plataforma segura e privada" : "Ambiente confortável"}
        </li>

        <li className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-[#568F73]/10 flex items-center justify-center">
            <Check className="text-[#568F73]" />
          </div>
          {isOnline ? "Flexibilidade de horários" : "Localização acessível"}
        </li>

        <li className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-[#568F73]/10 flex items-center justify-center">
            <Check className="text-[#568F73]" />
          </div>
          {isOnline ? "Acompanhamento contínuo" : "Estacionamento disponível"}
        </li>
      </ul>
      <button className="mt-4 w-full bg-[#568F73] text-white py-3 rounded-lg hover:bg-[#4A7C64] transition-colors">
        {isOnline ? "Agendar Online" : "Agendar Presencial"}
      </button>
    </div>
  );
};
