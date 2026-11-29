/* eslint-disable @next/next/no-img-element -- Jest stand-in for next/image */
import type { ImgHTMLAttributes } from "react";

type NextImageMockProps = ImgHTMLAttributes<HTMLImageElement> & {
  fill?: boolean;
  priority?: boolean;
  unoptimized?: boolean;
};

export default function NextImageMock({ alt = "", ...props }: NextImageMockProps) {
  const rest = { ...props };
  delete rest.fill;
  delete rest.priority;
  delete rest.unoptimized;

  return <img alt={alt} {...rest} />;
}
