import type { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  helperText?: string;
  label: string;
};

export function Textarea({
  helperText,
  id,
  label,
  ...props
}: TextareaProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-warm-ink"
      >
        {label}
      </label>
      <textarea
        id={id}
        className="min-h-52 w-full resize-none rounded-[1.5rem] border border-warm-border bg-warm-bg px-5 py-4 text-base leading-7 text-warm-ink outline-none transition-colors placeholder:text-warm-ink/35 focus:border-warm-accent focus:ring-2 focus:ring-warm-accent/20"
        {...props}
      />
      {helperText ? (
        <p className="mt-2 text-sm leading-6 text-warm-ink/55">{helperText}</p>
      ) : null}
    </div>
  );
}
