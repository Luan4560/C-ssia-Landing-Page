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
    <div className="w-92 h-69.5 bg-[#F7F6F2] p-3 rounded-xl flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex  gap-1 mb-2">
          {Array.from({ length: 5 }).map(() => (
            <Star color="#E0BF85" fill="#E0BF85" size={16} />
          ))}
        </div>
        <Quote size={32} color="#EAD7DA" />
      </div>
      <div className="flex flex-col p-2">
        <span>"{text}"</span>
      </div>
      <div className="">
        <p className="font-bold text-[#29303D]">{patientName}</p>
        <p>{timePatiented}</p>
      </div>
    </div>
  );
};
