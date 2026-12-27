import Link from "next/link";
import clsx from "clsx";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
} & (
  | { as: "a"; href: string; target?: string }
  | { as?: "button"; type?: "button" | "submit" | "reset"; disabled?: boolean; onClick?: () => void }
);

export function Button(props: ButtonProps) {
  const styles = clsx("button", props.variant ?? "primary", props.className);
  if (props.as === "a") {
    return <Link className={styles} href={props.href} target={props.target} rel={props.target === "_blank" ? "noopener noreferrer" : undefined}>{props.children}</Link>;
  }
  return <button className={styles} type={props.type ?? "button"} disabled={props.disabled} onClick={props.onClick}>{props.children}</button>;
}
