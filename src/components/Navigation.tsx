import { X, Menu } from "lucide-react";
import { useState, useEffect } from "react";

const links = [
  { name: "Sobre", href: "#about" },
  { name: "Abordagem", href: "#approach" },
  { name: "Depoimentos", href: "#depoiments" },
  { name: "Serviços", href: "#services" },
  { name: "FAQ", href: "#faq" },
  { name: "Contato", href: "#contact" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  const handleLinkClick = () => {
    setOpen(false);
  };

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const sectionId = href.substring(1); // Remove o "#"
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      setOpen(false);
    }
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <nav>
      <div className="hidden md:flex space-x-6 lg:space-x-4 items-center">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={(e) => handleSmoothScroll(e, link.href)}
            className="text-[#29303D] hover:text-[#568F73] transition-colors duration-200 text-sm lg:text-base font-medium"
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Mobile Button */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-[#29303D] hover:text-[#568F73] transition-colors p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
      <>
        <div
          className={`fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300 ease-in-out ${
            open
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setOpen(false)}
          aria-hidden={!open}
        />

        <div
          className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-[#FCFAF8] z-50 md:hidden shadow-2xl transform transition-transform duration-300 ease-in-out ${
            open
              ? "translate-x-0 pointer-events-auto"
              : "translate-x-full pointer-events-none"
          }`}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-6 border-b border-[#E7E2DA]">
              <strong className="text-[#29303D] font-bold text-lg">Menu</strong>
              <button
                onClick={() => setOpen(false)}
                className="text-[#29303D] hover:text-[#568F73] transition-colors p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Fechar menu"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col p-6 space-y-4 flex-1">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    handleSmoothScroll(e, link.href);
                    handleLinkClick();
                  }}
                  className="text-[#29303D] hover:text-[#568F73] transition-colors duration-200 text-lg font-medium py-3 border-b border-[#E7E2DA] last:border-b-0 min-h-[44px] flex items-center"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </>
    </nav>
  );
}
