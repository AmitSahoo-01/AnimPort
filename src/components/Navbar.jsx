import TextReveal from "./TextReveal";
import useViewTransition from "@/hooks/useViewTransition";
import { useLocation } from "react-router-dom";

const Navbar = () => {
  const { navigateTo } = useViewTransition();
  const location = useLocation();

  const handleNavClick = (sectionId) => {
    if (location.pathname === "/") {
      if (sectionId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    } else {
      if (sectionId === "top") {
        navigateTo("/");
      } else {
        navigateTo("/");
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    }
  };

  return (
    <div className="fixed z-[30] px-[3rem] top-0 left-0 h-[6vh] flex items-center justify-between w-full mix-blend-difference text-white">
      <div className="leftNameSide cursor-pointer" onClick={() => handleNavClick("top")}>
        <TextReveal>
          <h3 className="text-[1.2rem] font-bold font-mono tracking-wider">AMIT SAHOO</h3>
        </TextReveal>
      </div>
      <div className="rightLinkSide flex gap-[1.6rem]">
        <div className="cursor-pointer" onClick={() => handleNavClick("top")}>
          <TextReveal>
            <h3 className="text-[1.1rem] font-mono">Home</h3>
          </TextReveal>
        </div>
        <div className="cursor-pointer" onClick={() => handleNavClick("projects")}>
          <TextReveal>
            <h3 className="text-[1.1rem] font-mono">Projects</h3>
          </TextReveal>
        </div>
        <div className="cursor-pointer" onClick={() => handleNavClick("about")}>
          <TextReveal>
            <h3 className="text-[1.1rem] font-mono">About</h3>
          </TextReveal>
        </div>
        <div className="cursor-pointer" onClick={() => handleNavClick("contact")}>
          <TextReveal>
            <h3 className="text-[1.1rem] font-mono">Contact</h3>
          </TextReveal>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
