interface InfoCardProps {
  number: string;
  description: string;
}

export const InfoCard = ({ number, description }: InfoCardProps) => {
  return (
    <div className="flex w-full md:w-auto flex-1 items-center gap-4 bg-[#FCFAF8] p-3 md:p-4 rounded-xl min-h-[88px]">
      <div className="flex flex-col p-2">
        <span className="text-2xl md:text-3xl font-bold text-[#568F73]">
          {number}
        </span>
        <span className="text-sm md:text-base text-[#568F73]">
          {description}
        </span>
      </div>
    </div>
  );
};
