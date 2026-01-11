interface InfoCardProps {
  number: string;
  description: string;
}

export const InfoCard = ({ number, description }: InfoCardProps) => {
  return (
    <div className="flex w-65 h-22 items-center gap-4 bg-[#FCFAF8] p-2 rounded-xl">
      <div className="flex flex-col p-2">
        <span className="text-3xl font-bold text-[#568F73]">{number}</span>
        <span className="text-[#568F73]">{description}</span>
      </div>
    </div>
  );
};
