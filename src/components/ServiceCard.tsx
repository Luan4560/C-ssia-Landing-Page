import { Check } from "lucide-react";
interface ServiceCardProps {
  icon: React.ReactNode;
  isOnline?: boolean;
}

export const ServiceCard = ({ icon, isOnline }: ServiceCardProps) => {
  const handleContact = () => {
    const contactUrl = "https://wa.me/62993994571"; // Substitua pelo número de telefone real
    window.open(contactUrl, "_blank");
  };
  return (
    <div className="w-full max-w-md md:max-w-lg lg:max-w-xl rounded-xl p-6 md:p-8 bg-[#FCFAF8] shadow-sm flex flex-col gap-4 md:gap-6 mt-6 md:mt-10">
      <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#568F73] flex items-center justify-center shrink-0">
        {icon}
      </div>
      <h4 className="text-lg md:text-xl text-[#29303D] font-bold">
        {isOnline ? "Atendimento Online" : "Atendimento Presencial"}
      </h4>
      <p className="text-sm md:text-base text-[#676F7E]">
        {isOnline
          ? "Sessões por videoconferência em plataforma segura. Ideal para quem busca flexibilidade e conforto do próprio lar."
          : "Sessões presenciais em ambiente acolhedor e confortável. Ideal para quem prefere o contato presencial."}
      </p>
      <ul className="flex flex-col gap-3 md:gap-4">
        <li className="flex items-start gap-3 md:gap-4">
          <div className="w-8 h-8 rounded-full bg-[#568F73]/10 flex items-center justify-center shrink-0 mt-0.5">
            <Check className="text-[#568F73]" size={16} />
          </div>
          <span className="text-sm md:text-base">Sessões de 50 minutos</span>
        </li>

        <li className="flex items-start gap-3 md:gap-4">
          <div className="w-8 h-8 rounded-full bg-[#568F73]/10 flex items-center justify-center shrink-0 mt-0.5">
            <Check className="text-[#568F73]" size={16} />
          </div>
          <span className="text-sm md:text-base">
            {isOnline ? "Plataforma segura e privada" : "Ambiente confortável"}
          </span>
        </li>

        <li className="flex items-start gap-3 md:gap-4">
          <div className="w-8 h-8 rounded-full bg-[#568F73]/10 flex items-center justify-center shrink-0 mt-0.5">
            <Check className="text-[#568F73]" size={16} />
          </div>
          <span className="text-sm md:text-base">
            {isOnline ? "Flexibilidade de horários" : "Localização acessível"}
          </span>
        </li>

        <li className="flex items-start gap-3 md:gap-4">
          <div className="w-8 h-8 rounded-full bg-[#568F73]/10 flex items-center justify-center shrink-0 mt-0.5">
            <Check className="text-[#568F73]" size={16} />
          </div>
          <span className="text-sm md:text-base">
            {isOnline ? "Acompanhamento contínuo" : "Estacionamento disponível"}
          </span>
        </li>
      </ul>
      <button
        onClick={() => handleContact()}
        className="mt-4 w-full bg-[#568F73] text-white py-3 md:py-3.5 rounded-lg hover:bg-[#4A7C64] transition-colors text-sm md:text-base font-semibold min-h-[44px]"
      >
        {isOnline ? "Agendar Online" : "Agendar Presencial"}
      </button>
    </div>
  );
};
