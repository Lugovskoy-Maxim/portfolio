import type { ComponentProps } from "react";
import Link from "next/link";

type CvLinkProps = Pick<ComponentProps<typeof Link>, "className" | "children" | "onClick">;

export default function CvLink(props: CvLinkProps) {
  // Load the CV stylesheet only when navigating to the resume.
  return <Link {...props} href="/cv" prefetch={false} />;
}
