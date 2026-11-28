import Image from "next/image";

type ClinicPhotoProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes: string;
};

export function ClinicPhoto({
  src,
  alt,
  priority = false,
  className = "",
  sizes,
}: ClinicPhotoProps) {
  return (
    <div data-reveal className={`relative overflow-hidden rounded-card ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}
