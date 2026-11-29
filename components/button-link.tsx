import Link from "next/link";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "mint";
  external?: boolean;
  testId?: string;
};

const variants = {
  primary: "btn-primary text-white",
  mint: "btn-mint",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  testId,
}: ButtonLinkProps) {
  const className = `inline-flex items-center rounded-button px-5 py-[14px] font-sans text-sm leading-none font-bold ${variants[variant]}`;
  const opensNewTab = external || href.startsWith("http");

  if (opensNewTab || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={className}
        data-testid={testId}
        {...(opensNewTab
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a href={href} className={className} data-testid={testId}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} data-testid={testId}>
      {children}
    </Link>
  );
}
