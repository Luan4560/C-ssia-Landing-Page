import backgroundImage from "../assets/bg-image.png";
import { Badge } from "./Badge";

export const HeroSection = () => {
  const handleContact = () => {
    const contactUrl = "https://wa.me/62993994571"; // Substitua pelo número de telefone real
    window.open(contactUrl, "_blank");
  };

  const handleGoToFAQ = () => {
    const faqSection = document.getElementById("faq");
    if (faqSection) {
      faqSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section
      className="w-full max-w-full relative min-h-screen h-screen bg-cover bg-center bg-no-repeat m-0 p-0"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(252, 250, 248, 0.95) 0%, rgba(252, 250, 248, 0.80) 50%, rgba(252, 250, 248, 0.40) 100%)",
        }}
      ></div>
      <div className="relative z-10 flex items-center justify-center h-full px-4 md:px-8 lg:px-16">
        <div className="w-full max-w-4xl flex flex-col items-start justify-center gap-4 md:gap-6 p-4 md:p-8 rounded-md">
          <Badge text="Psicóloga Clínica • CRP 09/013307" color="pink" />

          <h1 className="font-bold text-[#29303D] text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight">
            Encontre equilíbrio e <br />
            <span
              className="text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #568F73 0%, #E0BF85 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
            >
              bem-estar emocional
            </span>
          </h1>

          <p className="text-sm md:text-base lg:text-lg text-[#676F7E] max-w-2xl">
            Através da Terapia Cognitivo-Comportamental, ajudo você a
            transformar padrões de pensamento e alcançar uma vida mais plena e
            significativa.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full sm:w-auto">
            <button
              onClick={() => handleContact()}
              className="bg-[#568F73] rounded-xl px-6 md:px-8 py-3 md:py-[9.5px] text-white font-semibold text-sm md:text-base hover:bg-[#4A7C64] transition-colors min-h-[44px]"
            >
              Agendar Consulta
            </button>
            <button
              onClick={() => handleGoToFAQ()}
              className="bg-white rounded-xl px-6 md:px-8 py-3 md:py-[9.5px] text-[#29303D] font-semibold text-sm md:text-base hover:bg-gray-50 transition-colors min-h-[44px]"
            >
              Conheça Mais
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-8">
            <div className="flex items-center gap-3">
              <div className="rounded-full w-3 h-3 bg-[#568F73]" />
              <span className="text-sm md:text-base">Atendimento Online</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-full w-3 h-3 bg-[#E0BF85]" />
              <span className="text-sm md:text-base">
                Atendimento Presencial
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
