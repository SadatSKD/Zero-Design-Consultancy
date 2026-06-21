"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    Webflow?: any;
  }
}

export default function WebflowInitializer({ pageId }: { pageId: string }) {
  useEffect(() => {
    document.documentElement.setAttribute("data-wf-page", pageId);
    
    const initWebflow = () => {
      if (window.Webflow && window.Webflow.destroy) {
        window.Webflow.destroy();
        window.Webflow.ready();
        window.Webflow.require("ix2").init();
        
        // Physically alter scroll position to bypass Webflow's scroll cache optimization
        const triggerScroll = () => {
          window.scrollBy(0, 1);
          window.scrollBy(0, -1);
          window.dispatchEvent(new Event("resize"));
        };
        
        setTimeout(triggerScroll, 10);
        setTimeout(triggerScroll, 100);
        setTimeout(triggerScroll, 500);
      }
    };

    if (window.Webflow) {
      initWebflow();
    } else {
      const interval = setInterval(() => {
        if (window.Webflow) {
          clearInterval(interval);
          initWebflow();
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [pageId]);

  return null;
}
