import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string };

export default function Field({ label, error, ...input }: Props) {
  const inputId = input.id ?? input.name;
  const errorId = error && inputId ? `${inputId}-error` : undefined;

  return (
    <label htmlFor={inputId} className="block text-sm font-medium">
      {label}
      <input
        {...input}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={errorId}
        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 font-normal outline-[#0B5F57] aria-invalid:border-red-600"
      />
      {error && (
        <span id={errorId} className="mt-1 block font-normal text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}