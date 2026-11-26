import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import Lenis from "lenis";
import "./styles/Navbar.css";
import { config } from "../config";

import { usePrivateAuth } from "../context/PrivateAuthContext";

gsap.registerPlugin(ScrollTrigger);
export let lenis: Lenis | null = null;

const Navbar = () => {
  const { openModal, isAuthenticated } = usePrivateAuth();

  const handleOpjClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAuthenticated) {
      const personalAppUrl = (
        import.meta.env.VITE_PERSONAL_APP_URL ||
        import.meta.env.VITE_PERSONAL_URL ||
        (import.meta.env.PROD
          ? "https://portfolio-personal-mu-ruddy.vercel.app"
          : "http://localhost:5174")
      ).replace(/\/$/, "");
      window.location.href = personalAppUrl;
    } else {
      openModal();
    }
  };

  useEffect(() => {

    // Initialize Lenis smooth scroll
    lenis = new Lenis({
      duration: 1.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.7,
      touchMultiplier: 2,
      infinite: false,
    });

    // Start paused
    lenis.stop();

    // Handle smooth scroll animation frame
    function raf(time: number) {
      lenis?.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Handle navigation links
    const links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const elem = e.currentTarget as HTMLAnchorElement;
          const section = elem.getAttribute("data-href");
          if (section && lenis) {
            const target = document.querySelector(section) as HTMLElement;
            if (target) {
              lenis.scrollTo(target, {
                offset: 0,
                duration: 1.5,
              });
            }
          }
        }
      });
    });

    // Handle resize
    window.addEventListener("resize", () => {
      lenis?.resize();
    });

    return () => {
      lenis?.destroy();
    };
  }, []);
  return (
    <>
      <div className="header">
        <button
          type="button"
          className="navbar-title"
          data-cursor="disable"
          style={{
            cursor: "pointer",
            background: "none",
            border: "none",
            padding: 0,
            margin: 0,
            color: "inherit",
            font: "inherit",
            textDecoration: "none",
            textAlign: "left",
            display: "inline-block",
            position: "relative",
            zIndex: 10000,
            pointerEvents: "auto",
          }}
          onClick={handleOpjClick}
        >
          OPJ
        </button>

        <a
          href={`mailto:${config.contact.email || config.social.email}`}
          className="navbar-connect"
          data-cursor="disable"
        >
          {config.contact.email || config.social.email}
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
