"use client";

import { useEffect, useState } from "react";
import NavbarSlider from "./NavbarSlider";

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const deviceResponsive = () => {
    const availWidth = window.innerWidth;
    if (availWidth <= 1023) {
      setIsSidebarOpen(false);
    } else {
      setIsSidebarOpen(true);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    deviceResponsive();
    window.addEventListener("resize", deviceResponsive);
    return () => {
      window.removeEventListener("resize", deviceResponsive);
    };
  }, []);

  return (
    <div className={`${isSidebarOpen ? "w-71.5" : "w-fit"}`}>
      <NavbarSlider></NavbarSlider>
    </div>
  );
};

export default Navbar;
