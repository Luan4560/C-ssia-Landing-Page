interface BadgeProps {
  text: string;
  color: "green" | "pink";
}

export const Badge = ({ text, color }: BadgeProps) => {
  return (
    <div
      className={`w-max ${
        color === "green" ? "bg-[#568F73]/10" : "bg-[#70434A]/10"
      } rounded-2xl py-1 px-3 text-center`}
    >
      <span
        className={`text-xs md:text-sm font-medium ${
          color === "green" ? "text-[#568F73]" : "text-[#70434A]"
        }`}
      >
        {text}
      </span>
    </div>
  );
};
