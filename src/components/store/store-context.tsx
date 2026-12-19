"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { fetchStoreProfile } from "@/lib/api/store";
import {
  applyStoreColors,
  defaultStoreProfile,
  readCachedStoreProfile,
  storeThemeCss,
  writeCachedStoreProfile,
  type StoreProfile,
} from "@/lib/store-profile";

const StoreContext = createContext<StoreProfile>(defaultStoreProfile);

function applyDocumentBrand(profile: StoreProfile) {
  const from = defaultStoreProfile.name;
  const builtHome = `${from} | ${defaultStoreProfile.browserTitle}`;
  if (document.title === builtHome) {
    document.title = `${profile.name} | ${profile.browserTitle}`;
  } else if (from !== profile.name && document.title.includes(from)) {
    document.title = document.title.split(from).join(profile.name);
  }

  const meta = document.querySelector('meta[name="description"]');
  if (!meta) return;
  let content = meta.getAttribute("content") ?? "";
  if (content === defaultStoreProfile.subtitle) {
    content = profile.subtitle;
  }
  if (from !== profile.name && content.includes(from)) {
    content = content.split(from).join(profile.name);
  }
  meta.setAttribute("content", content);
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [profile, setProfile] = useState<StoreProfile>(defaultStoreProfile);

  useEffect(() => {
    let active = true;
    const cached = readCachedStoreProfile();
    if (cached) {
      applyStoreColors(cached);
      setProfile(cached);
    }
    fetchStoreProfile().then((next) => {
      if (!active) return;
      applyStoreColors(next);
      writeCachedStoreProfile(next);
      setProfile(next);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    applyStoreColors(profile);
    applyDocumentBrand(profile);
    const id = window.setTimeout(() => applyDocumentBrand(profile), 300);
    return () => window.clearTimeout(id);
  }, [profile, pathname]);

  return (
    <StoreContext.Provider value={profile}>
      <style>{storeThemeCss(profile)}</style>
      {children}
    </StoreContext.Provider>
  );
}

export function useStoreProfile(): StoreProfile {
  return useContext(StoreContext);
}
