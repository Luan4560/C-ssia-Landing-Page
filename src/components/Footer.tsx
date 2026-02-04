export const Footer = () => {
  return (
    <footer className="w-full flex justify-center mt-8 md:mt-12 border-t border-[#E7E2DA]">
      <div className="w-full max-w-7xl flex flex-col md:flex-row items-center md:items-end justify-between gap-4 md:gap-6 py-6 md:py-8 px-4 md:px-8">
        <div className="flex flex-col items-center md:items-start">
          <strong className="text-[#29303D] text-base md:text-lg">
            Cássia Ferreira
          </strong>
          <p className="text-sm md:text-base text-[#676F7E] text-center md:text-left">
            Psicóloga Clínica • CRP 09/013307
          </p>
        </div>

        <div className="text-center md:text-right">
          <p className="text-xs md:text-sm text-[#676F7E]">
            &copy; 2026 Feito por LN Software 🖱️
          </p>
        </div>
      </div>
    </footer>
  );
};
