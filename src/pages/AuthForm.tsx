import type { FormEvent, ReactNode } from "react";

interface AuthFormProps {
  title: string;
  submitText: string;
  children: ReactNode;
  extraText: string;
  extraLink: string;
  extraLinkText: string;
}

export default function AuthForm({
  title,
  submitText,
  children,
  extraText,
  extraLink,
  extraLinkText,
}: AuthFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">{title}</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {children}

          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition"
          >
            {submitText}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          {extraText} <a href={extraLink} className="font-semibold text-blue-700 hover:underline">{extraLinkText}</a>
        </p>
      </div>
    </div>
  );
}
