import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Badge } from "./Badge";

export const ContactSection = () => {
  return (
    <section className="bg-[#FAF8F5] py-16 px-8 text-center">
      <div className="grid grid-cols-2 gap-16 items-center">
        <div className="flex items-start flex-col gap-4">
          <Badge text="CONTATO" color="green" />
          <h3 className="text-[36px] font-bold text-[#29303D] mt-4">
            Vamos Conversar?
          </h3>
          <p className="text-sm text-left  ">
            Dê o primeiro passo em direção ao seu bem-estar. Entre em contato
            <br /> para <br />
            agendar sua consulta ou esclarecer dúvidas.
          </p>

          <div className="mt-3 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#568F73] flex items-center justify-center">
              <Phone className="text-[#FCFAF8]" size={20} />
            </div>
            <div className="flex flex-col text-left">
              <p className="text-sm">Telefone</p>
              <p className="text-lg text-[#29303D]"> (62) 99399-4571 </p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#568F73] flex items-center justify-center">
              <Mail className="text-[#FCFAF8]" size={20} />
            </div>
            <div className="flex flex-col text-left">
              <p className="text-sm">E-mail</p>
              <a
                href="mailto:contato@cassia.com.br"
                className="text-lg text-[#29303D]"
              >
                {" "}
                contato@cassia.com.br{" "}
              </a>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#568F73] flex items-center justify-center">
              <MapPin className="text-[#FCFAF8]" size={20} />
            </div>
            <div className="flex flex-col text-left">
              <p className="text-sm">Endereço</p>
              <p className="text-lg text-[#29303D]">
                {" "}
                R. 89, n° 336 - St. Sul, Goiânia - GO, 74093-140
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#568F73] flex items-center justify-center">
              <Clock className="text-[#FCFAF8]" size={20} />
            </div>
            <div className="flex flex-col text-left">
              <p className="text-sm">Horário de Funcionamento</p>
              <p className="text-lg text-[#29303D]">
                {" "}
                Segunda a Sexta: 7h às 21h - Sábado: 8h às 18h
              </p>
            </div>
          </div>
        </div>

        <div className="w-136 h-87 bg-[#568F73] rounded-xl p-10">
          <div className="w-full flex items-start flex-col gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#569F73]/50 flex items-center justify-center">
              <MessageCircle color="#FCFAF8" size={25} />
            </div>
            <div className="text-left">
              <h4 className="text-[30px] font-bold text-[#FCFAF8]">
                Agende pelo WhatsApp
              </h4>

              <p className="mt-2 text-[#FCFAF8]/70 font-medium">
                A forma mais rápida e prática de entrar em contato. Respondo
                mensagens em até 24 horas.
              </p>
            </div>

            <button className="w-full cursor-pointer mt-4 bg-[#FCFAF8] text-[#568F73] py-3 px-6 rounded-lg font-bold hover:opacity-90 transition-colors ">
              <MessageCircle className="inline mr-2" size={20} />
              Conversar no WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
