import { useState } from "react";
import { useUserNotice } from "@/components/feedback/UserNotice";
import { IconCheck } from "@/components/icons/IconCheck";
import { IconCopy } from "@/components/icons/IconCopy";
import { IconButton } from "@/components/ui/IconButton";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/cn";

type CopyEmailButtonProps = {
  email: string;
};

/** Copies the contact email and tells the user clearly if it worked or not. */
export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const { copy } = useI18n();
  const { showNotice } = useUserNotice();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    let didCopy = false;

    try {
      await navigator.clipboard.writeText(email);
      didCopy = true;
    } catch {
      const fallbackArea = document.createElement("textarea");
      fallbackArea.value = email;
      fallbackArea.setAttribute("readonly", "");
      fallbackArea.style.position = "fixed";
      fallbackArea.style.left = "-9999px";
      document.body.appendChild(fallbackArea);
      fallbackArea.select();
      try {
        didCopy = document.execCommand("copy");
      } catch {
        didCopy = false;
      }
      document.body.removeChild(fallbackArea);
    }

    if (didCopy) {
      setCopied(true);
      showNotice(copy.notices.emailCopied);
      setTimeout(() => setCopied(false), 2000);
    } else {
      showNotice(copy.notices.emailCopyFailed);
    }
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