"use client";

import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  OPEN_CONSENT_EVENT,
  readConsent,
  saveConsent,
  type Consent,
} from "@/lib/analytics";

export function ConsentBanner() {
  const t = useTranslations("consent");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Rendered after mount: the static HTML can't know the stored answer.
    if (readConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (consent: Consent) => {
    saveConsent(consent);
    setOpen(false);
  };

  return (
    <section
      aria-label={t("label")}
      className="card fixed inset-x-4 bottom-4 z-50 p-5 shadow-lift! min-[561px]:right-auto min-[561px]:max-w-[400px]"
    >
      <div className="flex gap-3.5">
        <span className="icon-tile h-10! w-10!">
          <Cookie className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="text-[15px] leading-normal text-muted">{t("text")}</p>
      </div>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => choose("denied")}
        >
          {t("decline")}
        </Button>
        <Button type="button" size="sm" onClick={() => choose("granted")}>
          {t("accept")}
        </Button>
      </div>
    </section>
  );
}

export function ConsentSettingsButton({ className }: { className?: string }) {
  const t = useTranslations("consent");
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
      className={className}
    >
      {t("settings")}
    </button>
  );
}
