"use client";

import { useRef, useState } from "react";
import { CheckCircle2, FileText, Paperclip, Send, X } from "lucide-react";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

const ACCEPTED = ".pdf,.step,.stp,.stl,.dwg,.dxf,.iges,.igs,.zip,.7z,.rar,.png,.jpg,.jpeg,.webp";

type RFQDict = {
  title: string;
  intro: string;
  ariaLabel: string;
  fields: {
    name: string; namePh: string;
    company: string; companyPh: string;
    email: string; emailPh: string;
    phone: string; phonePh: string;
    quantity: string; quantityPh: string;
    material: string; materialPh: string;
    message: string; messagePh: string;
  };
  files: {
    label: string; hint: string; attachButton: string;
    countSuffix: string; removeAria: string;
  };
  consent: string;
  submit: string;
  submitting: string;
  success: { title: string; body: string; another: string };
  errors: { generic: string; network: string };
};

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function RFQForm({
  dict,
  privacyHref,
  privacyLabel,
}: {
  dict: RFQDict;
  privacyHref: string;
  privacyLabel: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function onFilesPicked(picked: FileList | null) {
    if (!picked) return;
    const next = [...files, ...Array.from(picked)].slice(0, 5);
    setFiles(next);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function removeFile(idx: number) {
    setFiles((f) => f.filter((_, i) => i !== idx));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "submitting" });

    const fd = new FormData(e.currentTarget);
    fd.delete("files");
    for (const f of files) fd.append("files", f);

    try {
      const res = await fetch("/api/rfq/", { method: "POST", body: fd });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setStatus({ kind: "error", message: data?.error ?? dict.errors.generic });
        return;
      }
      setStatus({ kind: "success" });
      formRef.current?.reset();
      setFiles([]);
    } catch {
      setStatus({ kind: "error", message: dict.errors.network });
    }
  }

  if (status.kind === "success") {
    return (
      <div className="border border-brand/30 bg-brand-soft p-8 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-5 text-xl font-semibold tracking-tight">{dict.success.title}</h2>
        <p className="mt-2 text-sm text-muted">{dict.success.body}</p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
        >
          {dict.success.another}
        </button>
      </div>
    );
  }

  const submitting = status.kind === "submitting";

  return (
    <div className="border border-border bg-surface p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <FileText className="h-5 w-5" />
        <h2 className="text-xl font-semibold tracking-tight">{dict.title}</h2>
      </div>
      <p className="mt-2 text-sm text-muted">{dict.intro}</p>

      <form ref={formRef} className="mt-8 space-y-5" onSubmit={onSubmit} aria-label={dict.ariaLabel}>
        <div className="hidden" aria-hidden>
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={dict.fields.name} name="name" placeholder={dict.fields.namePh} />
          <Field label={dict.fields.company} name="company" placeholder={dict.fields.companyPh} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label={dict.fields.email}
            name="email"
            type="email"
            placeholder={dict.fields.emailPh}
            required
          />
          <Field label={dict.fields.phone} name="phone" type="tel" placeholder={dict.fields.phonePh} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={dict.fields.quantity} name="quantity" placeholder={dict.fields.quantityPh} />
          <Field label={dict.fields.material} name="material" placeholder={dict.fields.materialPh} />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-muted"
          >
            {dict.fields.message} <span className="text-brand">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            minLength={10}
            className="mt-2 block w-full border border-border bg-background px-3 py-2.5 text-sm placeholder:text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            placeholder={dict.fields.messagePh}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-muted">
            {dict.files.label}
          </label>
          <p className="mt-1 text-xs text-muted">{dict.files.hint}</p>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2 text-sm font-medium hover:border-brand/40"
            >
              <Paperclip className="h-4 w-4" />
              {dict.files.attachButton}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept={ACCEPTED}
              className="sr-only"
              onChange={(e) => onFilesPicked(e.target.files)}
            />
            {files.length > 0 && (
              <span className="text-xs text-muted">
                {files.length} {dict.files.countSuffix}
              </span>
            )}
          </div>
          {files.length > 0 && (
            <ul className="mt-3 space-y-2">
              {files.map((f, i) => (
                <li
                  key={`${f.name}-${i}`}
                  className="flex items-center justify-between gap-3 border border-border bg-background px-3 py-2 text-sm"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Paperclip className="h-3.5 w-3.5 shrink-0 text-muted" />
                    <span className="truncate">{f.name}</span>
                    <span className="shrink-0 text-xs text-muted">{formatSize(f.size)}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFile(i)}
                    className="shrink-0 rounded p-1 text-muted hover:bg-foreground/5 hover:text-foreground"
                    aria-label={`${dict.files.removeAria} ${f.name}`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {status.kind === "error" && (
          <div
            role="alert"
            className="border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-600 dark:text-red-400"
          >
            {status.message}
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            {dict.consent}{" "}
            <a href={privacyHref} className="underline hover:text-brand">{privacyLabel}</a>
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {submitting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                {dict.submitting}
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                {dict.submit}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-muted">
        {label} {required && <span className="text-brand">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 block w-full border border-border bg-background px-3 py-2.5 text-sm placeholder:text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      />
    </div>
  );
}
