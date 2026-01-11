import backgroundImage from "../assets/bg-image.png";
import { Badge } from "./Badge";

export const HeroSection = () => {
  return (
    <section
      className="w-full max-w-full relative h-screen bg-cover bg-center "
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(252, 250, 248, 0.95) 0%, rgba(252, 250, 248, 0.80) 50%, rgba(252, 250, 248, 0.40) 100%)",
        }}
      ></div>
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="w-184 h-100 flex flex-col items-start justify-center gap-6 p-8  rounded-md">
          <Badge text="Psicóloga Clínica • CRP 00/00000" color="pink" />

          <h1 className="font-bold text-[#29303D]">
            Encontre equilíbrio e <br />
            <span
              className="text-li text-transparent"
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

          <p className="text-">
            Através da Terapia Cognitivo-Comportamental, ajudo você a
            transformar padrões de pensamento e alcançar uma vida mais plena e
            significativa.
          </p>

          <div className="flex gap-4">
            <button className="bg-[#568F73] rounded-xl px-8 py-[9.5px] text-white font-semibold">
              Agendar Consulta
            </button>
            <button className="bg-white rounded-xl px-8 py-[9.5px] text-[#29303D] font-semibold">
              Conheca Mais{" "}
            </button>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="rounded-full w-3 h-3 bg-[#568F73]" /> Atendimento
              Online
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-full w-3 h-3 bg-[#E0BF85]" /> Atendimento
              Presencial
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
