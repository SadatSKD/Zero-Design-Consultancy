"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function WebflowInit() {
  const pathname = usePathname();

  useEffect(() => {
    // A small timeout ensures the DOM has updated before Webflow re-initializes
    const timer = setTimeout(() => {
      const win = window as any;
      if (typeof window !== "undefined" && win.Webflow) {
        win.Webflow.destroy();
        win.Webflow.ready();
        win.Webflow.require("ix2").init();

        // Close mobile menu if open
        const openNavButton = document.querySelector('.w-nav-button.w--open');
        if (openNavButton) {
          (openNavButton as HTMLElement).click();
        }
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
