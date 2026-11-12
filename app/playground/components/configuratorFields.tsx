import { createContext, useContext } from "react";

import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

/** Lets text inputs trigger the configurator's debounced apply when they lose focus. */
export const StyleConfiguratorApplyContext = createContext<{
  onTextBlur: () => void;
} | null>(null);

export function TextField({
  id,
  label,
  value,
  onChange,
  mono = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  mono?: boolean;
}) {
  const applyCtx = useContext(StyleConfiguratorApplyContext);

  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        value={value}
        spellCheck={mono ? false : undefined}
        className={mono ? "font-mono text-[0.85rem]" : undefined}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => applyCtx?.onTextBlur()}
      />
    </div>
  );
}

export function BodyField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const applyCtx = useContext(StyleConfiguratorApplyContext);

  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Textarea
        id={id}
        value={value}
        rows={3}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => applyCtx?.onTextBlur()}
      />
    </div>
  );
}
