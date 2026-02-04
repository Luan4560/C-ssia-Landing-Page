import { InfoText } from "./InfoText";
import AccordionItem from "./FAQAccordion";

export const FAQ = () => {
  return (
    <section
      id="faq"
      className="w-full bg-[#F7F6F2] pb-12 md:pb-16 min-h-screen md:min-h-0"
    >
      <div className="flex flex-col items-center justify-center gap-4 md:gap-6 py-8 md:py-12 mt-8 md:mt-10">
        <InfoText
          badgeText="DÚVIDAS FREQUENTES"
          title="Perguntas Frequentes"
          description="Esclareça suas principais dúvidas sobre o processo terapêutico."
        />
      </div>

      <div className="max-w-3xl mx-auto mt-6 md:mt-8 px-4 md:px-8">
        <AccordionItem title="Como funciona a primeira consulta?">
          A primeira consulta é um momento de acolhimento e conhecimento mútuo.
          Conversaremos sobre suas expectativas, histórico e principais
          demandas. É uma oportunidade para você conhecer minha forma de
          trabalho e tirar todas as suas dúvidas.
        </AccordionItem>

        <AccordionItem title="Qual a duração das sessões?">
          Cada sessão tem duração de 50 minutos, tanto para atendimento online
          quanto presencial. A frequência inicial recomendada é semanal, podendo
          ser ajustada conforme a evolução do tratamento.
        </AccordionItem>

        <AccordionItem title="O atendimento online é tão eficaz quanto o presencial?">
          Sim! Estudos científicos comprovam que a terapia online tem a mesma
          eficácia do atendimento presencial. O importante é que você se sinta
          confortável e tenha um espaço privado para as sessões.
        </AccordionItem>

        <AccordionItem title="Como funciona o sigilo profissional?">
          O sigilo é um pilar fundamental da psicoterapia. Tudo o que for
          compartilhado durante as sessões é absolutamente confidencial,
          conforme o Código de Ética do Psicólogo. Sua privacidade é minha
          prioridade.
        </AccordionItem>

        <AccordionItem title="Quais formas de pagamento são aceitas?">
          Aceito pagamento via PIX e transferência bancária. O pagamento é
          realizado previamente à sessão.
        </AccordionItem>

        <AccordionItem title="Como agendar uma consulta?">
          Você pode entrar em contato pelo WhatsApp, telefone ou e-mail.
          Responderei o mais breve possível para agendar o melhor horário para
          você.
        </AccordionItem>
      </div>
    </section>
  );
};
