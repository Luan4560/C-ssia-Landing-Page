interface CardIconProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const CardIcon = ({ title, description, icon }: CardIconProps) => {
  return (
    <div className="w-67.5 h-66.75 bg-[#F7F6F2] flex flex-col items-start gap-4 p-4 rounded-2xl">
      <div className="w-12 h-12 rounded-2xl bg-[#568F73] flex items-center justify-center">
        {icon}
      </div>
      <p className="text-[#29303D] font-bold text-lg">{title}</p>
      <p>{description}</p>
    </div>
  );
};
