import * as React from "react";
import Image from "next/image";

/**
 * Opening of every inner page: a trade photo running under the header, one
 * big sentence on it. Pages using it must be listed in PHOTO_HERO_PATHS.
 */
export function PageHero({
  title,
  lede,
  photo,
  photoPosition = "50% 50%",
  children,
}: {
  title: React.ReactNode;
  lede?: React.ReactNode;
  photo: string;
  photoPosition?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="dark relative -mt-18 flex min-h-[34rem] items-end overflow-hidden bg-background text-foreground lg:min-h-[38rem]">
      <Image
        src={photo}
        alt=""
        fill
        priority
        sizes="100vw"
        className="photo-drift object-cover"
        style={{ objectPosition: photoPosition }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(#1c0f0899,#1c0f0866_30%,#1c0f08e6_80%)] md:bg-[linear-gradient(#1c0f0899,transparent_25%),linear-gradient(90deg,#1c0f08f0,#1c0f08a6_50%,#1c0f0826)]"
      />
      <div className="container-page relative pt-32 pb-14 sm:pb-20">
        <h1 className="title-xl max-w-[9em]">{title}</h1>
        {lede && (
          <p className="mt-6 max-w-[34em] text-lg leading-normal text-pretty sm:text-xl">{lede}</p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
