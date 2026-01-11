import profileImage from "../assets/profile-image.png";

import { Badge } from "./Badge";
import { InfoCard } from "./InfoCard";

export const ProfileSection = () => {
  return (
    <section className="w-full bg-[#F7F6F2] py-24 mb-26">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-2 items-center gap-16 p-8">
        <div className="w-max-[544px] h-max-[725.33px] rounded-lg overflow-hidden">
          <img src={profileImage} alt="Foto de Cássia Ranniery" />
        </div>
        <div className="flex flex-col gap-6">
          <div className="w-30">
            <Badge text="SOBRE MIM" color="green" />
          </div>

          <h3 className="text-xl font-bold text-[#29303D]">Cássia Ferreira</h3>

          <p>
            Sou psicóloga clínica especializada em Terapia
            Cognitivo-Comportamental (TCC), com formação sólida e anos de
            experiência no atendimento a adultos e adolescentes.
          </p>

          <p>
            Minha abordagem é acolhedora e baseada em evidências científicas,
            focando em ajudar você a compreender e modificar padrões de
            pensamento que causam sofrimento emocional.
          </p>

          <p>
            Acredito que cada pessoa possui recursos internos para superar
            desafios. Meu papel é auxiliar você a descobrir esses recursos e
            desenvolver estratégias práticas para uma vida mais equilibrada.
          </p>
          <div className="flex gap-6">
            <InfoCard number="10+" description="Anos de experiência" />
            <InfoCard number="+500" description="Pacientes atendidos" />
          </div>
        </div>
      </div>
    </section>
  );
};
