import { Quote, Star } from "lucide-react";

interface DepoimentsCardProps {
  text: string;
  patientName: string;
  timePatiented?: string;
}

export const DepoimentsCard = ({
  text,
  patientName,
  timePatiented,
}: DepoimentsCardProps) => {
  return (
    <div className="w-[270px] min-w-[280px] sm:min-w-[320px] md:min-w-0 md:w-full bg-[#F7F6F2] p-4 md:p-6 rounded-xl flex flex-col justify-between min-h-[200px] md:min-h-[240px]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              color="#E0BF85"
              fill="#E0BF85"
              size={14}
              className="md:w-4 md:h-4"
            />
          ))}
        </div>
        <Quote size={24} className="md:w-8 md:h-8" color="#EAD7DA" />
      </div>
      <div className="flex flex-col p-2 flex-1">
        <span className="text-sm md:text-base text-[#676F7E]">"{text}"</span>
      </div>
      <div className="mt-4">
        <p className="font-bold text-[#29303D] text-sm md:text-base">
          {patientName}
        </p>
        <p className="text-xs md:text-sm text-[#676F7E]">{timePatiented}</p>
      </div>
    </div>
  );
};
