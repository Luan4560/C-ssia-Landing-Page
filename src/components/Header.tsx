import Navigation from "./Navigation";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 w-full bg-[#FCFAF8] z-50 border-b border-[#E7E2DA]">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between p-3 md:p-4 lg:p-6">
        <strong className="text-[#29303D] font-bold text-lg md:text-xl lg:text-2xl">
          Cássia Ferreira
        </strong>

        <Navigation />
      </div>
    </header>
  );
};
