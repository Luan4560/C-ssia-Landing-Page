import { Badge } from "./Badge";

interface InfoTextProps {
  title: string;
  description?: string;
  badgeText?: string;
}

export const InfoText = ({ title, description, badgeText }: InfoTextProps) => {
  return (
    <div className="w-170.25 flex flex-col items-center justify-center gap-4">
      <Badge text={badgeText || ""} color="green" />

      <h3 className="text-3xl font-bold text-[#29303D]">{title}</h3>

      <p className="text-center text-sm">{description}</p>
    </div>
  );
};
