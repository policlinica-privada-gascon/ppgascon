import type { AnchorHTMLAttributes, ReactNode } from "react";

type NextLinkMockProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children?: ReactNode;
};

export default function NextLinkMock({ href, children, ...rest }: NextLinkMockProps) {
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
