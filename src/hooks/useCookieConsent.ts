import { useState } from "react";

const STORAGE_KEY = "unidex_cookie_consent";

function readConsent(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function useCookieConsent() {
  const [accepted, setAccepted] = useState<boolean>(readConsent);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage unavailable — still dismiss for this session
    }
    setAccepted(true);
  };

  return { accepted, accept };
}
