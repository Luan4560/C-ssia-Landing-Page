import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Badge } from "./Badge";

export const ContactSection = () => {
  const handleContact = () => {
    const contactUrl = "https://wa.me/62993994571"; // Substitua pelo número de telefone real
    window.open(contactUrl, "_blank");
  };
  return (
    <section
      id="contact"
      className="bg-[#FAF8F5] py-12 md:py-16 lg:py-20 px-4 md:px-8 min-h-screen md:min-h-0"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start">
        <div className="flex items-start flex-col gap-4 md:gap-6">
          <Badge text="CONTATO" color="green" />
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#29303D] mt-2 md:mt-4">
            Vamos Conversar?
          </h3>
          <p className="text-sm md:text-base text-[#676F7E] text-left">
            Dê o primeiro passo em direção ao seu bem-estar. Entre em contato
            para agendar sua consulta ou esclarecer dúvidas.
          </p>

          <div className="mt-2 md:mt-3 flex items-start gap-3 md:gap-4 w-full">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#568F73] flex items-center justify-center shrink-0">
              <Phone className="text-[#FCFAF8]" size={18} />
            </div>
            <div className="flex flex-col text-left">
              <p className="text-xs md:text-sm text-[#676F7E]">Telefone</p>
              <a
                href="tel:+5562993994571"
                className="text-base md:text-lg text-[#29303D] hover:text-[#568F73] transition-colors"
              >
                +55 (62) 99399-4571
              </a>
            </div>
          </div>

          <div className="mt-2 md:mt-3 flex items-start gap-3 md:gap-4 w-full">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#568F73] flex items-center justify-center shrink-0">
              <Mail className="text-[#FCFAF8]" size={18} />
            </div>
            <div className="flex flex-col text-left">
              <p className="text-xs md:text-sm text-[#676F7E]">E-mail</p>
              <a
                target="_blank"
                href="mailto:contato@cassia.com.br"
                className="text-base md:text-lg text-[#29303D] hover:text-[#568F73] transition-colors break-all"
              >
                cassiafer.psi@outlook.com
              </a>
            </div>
          </div>

          <div className="mt-2 md:mt-3 flex items-start gap-3 md:gap-4 w-full">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#568F73] flex items-center justify-center shrink-0">
              <MapPin className="text-[#FCFAF8]" size={18} />
            </div>
            <div className="flex flex-col text-left">
              <p className="text-xs md:text-sm text-[#676F7E]">Endereço</p>
              <p className="text-base md:text-lg text-[#29303D]">
                R. 89, n° 336 - St. Sul, Goiânia - GO, 74093-140
              </p>
            </div>
          </div>

          <div className="mt-2 md:mt-3 flex items-start gap-3 md:gap-4 w-full">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#568F73] flex items-center justify-center shrink-0">
              <Clock className="text-[#FCFAF8]" size={18} />
            </div>
            <div className="flex flex-col text-left">
              <p className="text-xs md:text-sm text-[#676F7E]">
                Horário (Presencial e Online)
              </p>
              <p className="text-base md:text-lg text-[#29303D]">
                Segunda a Sexta: 7h às 21h
                <br className="hidden md:block" /> Sábado: 8h às 18h
              </p>
            </div>
          </div>
        </div>

        <div className="w-full bg-[#568F73] rounded-xl p-6 md:p-8 lg:p-10">
          <div className="w-full flex items-start flex-col gap-4 md:gap-6">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-[#569F73]/50 flex items-center justify-center shrink-0">
              <MessageCircle
                color="#FCFAF8"
                size={20}
                className="md:w-6 md:h-6"
              />
            </div>
            <div className="text-left">
              <h4 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#FCFAF8]">
                Agende pelo WhatsApp
              </h4>

              <p className="mt-2 text-sm md:text-base text-[#FCFAF8]/70 font-medium">
                A forma mais rápida e prática de entrar em contato. Respondo
                mensagens em até 24 horas.
              </p>
            </div>

            <button
              onClick={() => handleContact()}
              className="w-full cursor-pointer mt-4 bg-[#FCFAF8] text-[#568F73] py-3 md:py-3.5 px-6 rounded-lg font-bold hover:opacity-90 transition-colors min-h-[44px] text-sm md:text-base flex items-center justify-center"
            >
              <MessageCircle className="inline mr-2" size={18} />
              Conversar no WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
