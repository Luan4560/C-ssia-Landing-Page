import { Badge } from "./Badge";

interface InfoTextProps {
  title: string;
  description?: string;
  badgeText?: string;
}

export const InfoText = ({ title, description, badgeText }: InfoTextProps) => {
  return (
    <div className="w-full max-w-4xl px-4 md:px-8 flex flex-col items-center justify-center gap-4">
      <Badge text={badgeText || ""} color="green" />

      <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#29303D] text-center">
        {title}
      </h3>

      <p className="text-center text-sm md:text-base px-4">{description}</p>
    </div>
  );
};
