import profileImage from "../assets/profile-image.png";

import { Badge } from "./Badge";
import { InfoCard } from "./InfoCard";

export const ProfileSection = () => {
  return (
    <section
      id="about"
      className="w-full bg-[#F7F6F2] py-12 md:py-16 lg:py-24 mb-12 md:mb-20 lg:mb-26 min-h-screen md:min-h-0"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12 lg:gap-16 px-4 md:px-8">
        <div className="w-full max-w-[544px] mx-auto md:mx-0 rounded-lg overflow-hidden">
          <img
            src={profileImage}
            alt="Foto de Cássia Ranniery"
            className="w-full h-auto object-cover"
          />
        </div>
        <div className="flex flex-col gap-4 md:gap-6">
          <div className="w-max">
            <Badge text="SOBRE MIM" color="green" />
          </div>

          <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#29303D]">
            Cássia Ferreira
          </h3>

          <p className="text-sm md:text-base text-[#676F7E]">
            Sou psicóloga clínica especializada em Terapia
            Cognitivo-Comportamental (TCC), com formação sólida e anos de
            experiência no atendimento a adultos e adolescentes.
          </p>

          <p className="text-sm md:text-base text-[#676F7E]">
            Minha abordagem é acolhedora e baseada em evidências científicas,
            focando em ajudar você a compreender e modificar padrões de
            pensamento que causam sofrimento emocional.
          </p>

          <p className="text-sm md:text-base text-[#676F7E]">
            Acredito que cada pessoa possui recursos internos para superar
            desafios. Meu papel é auxiliar você a descobrir esses recursos e
            desenvolver estratégias práticas para uma vida mais equilibrada.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 mt-2">
            <InfoCard number="10+" description="Anos de experiência" />
            <InfoCard number="+500" description="Pacientes atendidos" />
          </div>
        </div>
      </div>
    </section>
  );
};
