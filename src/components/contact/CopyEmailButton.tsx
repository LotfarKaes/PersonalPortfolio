import { useState } from "react";
import { IconCheck } from "@/components/icons/IconCheck";
import { IconCopy } from "@/components/icons/IconCopy";
import { IconButton } from "@/components/ui/IconButton";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/cn";

type CopyEmailButtonProps = {
  email: string;
};

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const { copy } = useI18n();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const area = document.createElement("textarea");
      area.value = email;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
      } catch {
        /* ignore */
      }
      document.body.removeChild(area);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <IconButton
      type="button"
      small
      className={cn("copy-btn", copied && "copied")}
      aria-label={copied ? copy.contact.copied : copy.contact.copy}
      onClick={handleCopy}
    >
      <IconCopy />
      <IconCheck />
    </IconButton>
  );
}