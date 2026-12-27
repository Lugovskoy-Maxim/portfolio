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
    // Other GitHub Pages sites can share our origin without serving Next.js routes.
    const Anchor = /^https?:\/\//i.test(props.href) ? "a" : Link;
    return (
      <Anchor
        className={styles}
        href={props.href}
        target={props.target}
        rel={props.target === "_blank" ? "noopener noreferrer" : undefined}
      >
        {props.children}
      </Anchor>
    );
  }
  return <button className={styles} type={props.type ?? "button"} disabled={props.disabled} onClick={props.onClick}>{props.children}</button>;
}
