import { Link } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type LegalConsentProps = {
  id: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  tone?: "light" | "dark";
};

export function LegalConsent({
  id,
  checked,
  onCheckedChange,
  tone = "light",
}: LegalConsentProps) {
  const { t } = useI18n();
  const dark = tone === "dark";

  return (
    <div className="flex items-start gap-3">
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(value) => onCheckedChange(value === true)}
        className={cn("mt-0.5", dark && "border-white/40 data-[state=checked]:bg-[#FF5500]")}
      />
      <label
        htmlFor={id}
        className={cn("text-sm leading-relaxed", dark ? "text-zinc-300" : "text-slate-600")}
      >
        {t("legal.consent.prefix")}{" "}
        <Link
          to="/terminos"
          target="_blank"
          rel="noopener noreferrer"
          className={cn("font-semibold underline underline-offset-2", dark ? "text-white" : "text-slate-900")}
        >
          {t("legal.consent.terms")}
        </Link>{" "}
        {t("legal.consent.and")}{" "}
        <Link
          to="/privacidad"
          target="_blank"
          rel="noopener noreferrer"
          className={cn("font-semibold underline underline-offset-2", dark ? "text-white" : "text-slate-900")}
        >
          {t("legal.consent.privacy")}
        </Link>
        .
      </label>
    </div>
  );
}
