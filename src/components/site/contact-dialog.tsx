import { useEffect, useRef, useState, type FormEvent } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EYEBROW, PILL } from "./section";

const FIELD =
  "mt-2 w-full rounded-xl border border-foreground/25 bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 focus:border-ice focus:outline-hidden";
const CONTACT_EMAIL = "mohamednasser75689@gmail.com";

interface ContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ContactDialog({ open, onOpenChange }: ContactDialogProps) {
  const [emailDraft, setEmailDraft] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState("");
  const submitTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (submitTimer.current !== null) window.clearTimeout(submitTimer.current);
    },
    [],
  );

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next);
    if (!next) {
      if (submitTimer.current !== null) window.clearTimeout(submitTimer.current);
      submitTimer.current = null;
      setEmailDraft("");
      setIsSubmitting(false);
      setValidationError("");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    const form = new FormData(event.currentTarget);
    const read = (key: string) => {
      const value = form.get(key);
      return typeof value === "string" ? value : "";
    };
    const name = read("name").trim();
    const email = read("email").trim();
    const message = read("message").trim();
    if (!name || !email || !message) {
      setValidationError("Please complete each field before continuing.");
      return;
    }

    setValidationError("");
    setIsSubmitting(true);
    submitTimer.current = window.setTimeout(() => {
      const subject = encodeURIComponent(`VisionTrack: Orbital inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      setEmailDraft(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`);
      setIsSubmitting(false);
      submitTimer.current = null;
    }, 200);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto rounded-2xl border-foreground/20 bg-background/95 p-7 backdrop-blur-xl max-sm:w-[calc(100vw-2rem)] max-sm:rounded-2xl">
        <DialogHeader>
          <p className={EYEBROW}>VisionTrack: Orbital (SpaceBox-01)</p>
          <DialogTitle className="font-display text-xl font-normal text-ice">
            Contact Us
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-foreground/70">
            Project inquiries from competition judges, mentors and aerospace collaborators.
          </DialogDescription>
        </DialogHeader>

        {emailDraft ? (
          <div role="status" className="rounded-xl border border-safe/50 px-4 py-6 text-center">
            <p className="font-display text-sm text-safe">Your email draft is ready</p>
            <p className="mt-2 text-sm text-foreground/75">
              Your message has been prepared. Open your email app to send it.
            </p>
            <a href={emailDraft} className={`${PILL} mt-5 inline-flex`}>
              Open Email App
            </a>
            <p className="mt-4 text-xs text-foreground/60">
              If your email app did not open, contact us at{" "}
              <a className="text-ice underline" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-xs font-semibold uppercase tracking-[0.08em]">
              Name
              <input name="name" required maxLength={100} autoComplete="name" className={FIELD} />
            </label>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em]">
              Email
              <input
                name="email"
                type="email"
                required
                maxLength={255}
                autoComplete="email"
                className={FIELD}
              />
            </label>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em]">
              Message
              <textarea name="message" required maxLength={2000} rows={4} className={FIELD} />
            </label>
            {validationError ? (
              <p role="alert" className="text-sm text-critical">
                {validationError}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`${PILL} w-full disabled:opacity-50`}
            >
              {isSubmitting ? "Preparing…" : "Prepare Email"}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
