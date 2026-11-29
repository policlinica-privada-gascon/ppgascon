type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

const shell =
  "mx-auto w-full max-w-[1440px] px-5 nav:px-6 min-[1280px]:px-20";

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={className ? `${shell} ${className}` : shell}>{children}</div>
  );
}
