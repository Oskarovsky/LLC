import type { ElementType, HTMLAttributes, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
} & Omit<HTMLAttributes<HTMLElement>, "children" | "className">;

/** Structural wrapper only — never hides content. */
export function Reveal({
  children,
  className = "",
  delay: _delay = 0,
  as: Tag = "div",
  ...rest
}: RevealProps) {
  return (
    <Tag className={`reveal ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
