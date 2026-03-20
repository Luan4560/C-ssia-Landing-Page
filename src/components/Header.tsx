import Navigation from "./Navigation";
import logo from "../assets/logo.svg";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 w-full bg-[#FCFAF8] z-50 border-b border-[#E7E2DA]">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between p-3 md:p-4 lg:p-6">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Cássia Ferreira" className="h-20 w-20" />
          <strong className="text-[#29303D] font-bold text-lg md:text-xl lg:text-2xl">
            Cássia Ferreira
          </strong>
        </div>

        <Navigation />
      </div>
    </header>
  );
};
