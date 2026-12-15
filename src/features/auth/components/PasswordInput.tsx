import { Input } from "@heroui/react";
import { useState } from "react";

type PasswordInputProps = {
  readonly name: string;
  readonly value: string;
  readonly autoComplete: string;
  readonly onChange: (value: string) => void;
};

export function PasswordInput({ name, value, autoComplete, onChange }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        className="pr-20"
        autoComplete={autoComplete}
        name={name}
        type={visible ? "text" : "password"}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <button
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        className="absolute inset-y-0 right-1 flex items-center rounded-full px-3 text-xs font-semibold text-campus-ink/80 hover:text-campus-ink"
        type="button"
        onClick={() => setVisible((current) => !current)}
      >
        {visible ? "Hide" : "Show"}
      </button>
    </div>
  );
}
