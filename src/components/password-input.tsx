"use client";

import { useState, type InputHTMLAttributes } from "react";
import { useTranslations } from "next-intl";

// Champ mot de passe avec bouton afficher/masquer, pour vérifier la saisie avant d'envoyer.
export function PasswordInput({ className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  const t = useTranslations("common");
  const [visible, setVisible] = useState(false);
  return (
    <span className="relative block">
      <input {...props} type={visible ? "text" : "password"} className={`${className ?? ""} pr-24`} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-pressed={visible}
        className="absolute inset-y-0 right-0 px-3 text-sm font-semibold text-brand underline focus-visible:outline-2 focus-visible:outline-ring"
      >
        {visible ? t("hidePassword") : t("showPassword")}
      </button>
    </span>
  );
}
