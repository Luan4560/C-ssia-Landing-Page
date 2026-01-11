interface CardIconProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const CardIcon = ({ title, description, icon }: CardIconProps) => {
  return (
    <div className="w-full bg-[#F7F6F2] flex flex-col items-start gap-3 md:gap-4 p-4 md:p-6 rounded-2xl min-h-[200px] md:min-h-[240px]">
      <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#568F73] flex items-center justify-center shrink-0">
        {icon}
      </div>
      <p className="text-[#29303D] font-bold text-base md:text-lg">{title}</p>
      <p className="text-sm md:text-base text-[#676F7E]">{description}</p>
    </div>
  );
};
