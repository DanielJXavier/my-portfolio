import type { ReactNode } from "react";

import Image from "next/image";

type TimelineItemProps = Readonly<{
  imageSrc: string;
  imageAlt: string;
  title: ReactNode;
  lineColor: string;
  hasBlackLogo?: boolean;
  testId: string;
  children: ReactNode;
}>;

export default function TimelineItem({
  imageSrc,
  imageAlt,
  title,
  lineColor,
  hasBlackLogo,
  testId,
  children,
}: TimelineItemProps) {
  return (
    <article
      className={`my-6 sm:my-10 relative before:content-[''] before:absolute before:top-10 before:-bottom-5.25 before:sm:-bottom-9 last-of-type:before:bottom-0 before:left-4 before:ml-0.5 before:w-1 before:bg-linear-to-b ${lineColor} before:to-background before:-z-10`}
      data-testid={testId}
    >
      <header className="flex items-start gap-x-2">
        <span className="relative block size-10 shrink-0">
          <Image
            className={`size-10 rounded-full ${
              hasBlackLogo ? "border-2 border-solid border-secondary" : ""
            }`}
            src={imageSrc}
            fill
            sizes="40px"
            alt={imageAlt}
          />
        </span>

        <h2 className="text-base sm:text-lg md:text-xl xl:text-2xl font-bold leading-tight">
          {title}
        </h2>
      </header>

      {children}
    </article>
  );
}
