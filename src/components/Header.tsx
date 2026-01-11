import Navigation from "./Navigation";

export const Header = () => {
  return (
    <header className=" max-w-7xl w-full flex items-center justify-between p-3">
      <strong className="text-[#29303D] font-bold md:text-2xl">
        Cássia Ferreira
      </strong>

      <Navigation />
    </header>
  );
};
