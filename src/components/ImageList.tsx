"use client";

import React from "react";
import { Parallax } from "@/components/parallax";
import { useLenis } from "@studio-freight/react-lenis";
import Image from "next/image";

// If you want to type the lenis instance properly you can import Lenis from '@studio-freight/lenis'
// For now we'll use 'any' to avoid TS errors because @studio-freight/react-lenis has no types.
const ImageList: React.FC = () => {
  // useLenis returns an object with scrollTo and other methods
  // TS will complain without types, so we let it be 'any'
  const lenis = useLenis(({ scroll }: { scroll: number }) => {
    // called every scroll
    // console.log(scroll);
  }) as any;

  return (
    <>
      <button
        // button elements don’t have href attribute — removed it to avoid TS warning
        onClick={() => lenis?.scrollTo("#last-image", { lerp: 0.01 })}
        className="bg-white text-black capitalize p-4 font-semibold text-xl mt-16 hover:bg-white/90"
      >
        scroll to anchor
      </button>

      <Parallax speed={1} className="self-start">
        <Image
          src="https://picsum.photos/600/400?random=1"
          alt="Image"
          width={600}
          height={400}
          priority
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-2} className="self-end overflow-hidden">
        <Image
          src="https://picsum.photos/600/400?random=2"
          alt="Image"
          width={600}
          height={400}
          priority
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-1} className="self-center">
        <Image
          src="https://picsum.photos/400/600?random=3"
          alt="Image"
          width={400}
          height={600}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-1} className="self-start">
        <Image
          src="https://picsum.photos/600/400?random=4"
          alt="Image"
          width={600}
          height={400}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-2} className="self-end">
        <Image
          src="https://picsum.photos/600/400?random=5"
          alt="Image"
          width={600}
          height={400}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={2} className="self-start">
        <Image
          src="https://picsum.photos/600/400?random=6"
          alt="Image"
          width={600}
          height={400}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-1} className="self-center">
        <Image
          src="https://picsum.photos/400/600?random=7"
          alt="Image"
          width={400}
          height={600}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={1} className="self-end">
        <Image
          src="https://picsum.photos/600/400?random=8"
          alt="Image"
          width={600}
          height={400}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-12} className="self-start">
        <Image
          id="last-image"
          src="https://picsum.photos/600/400?random=9"
          alt="Image"
          width={600}
          height={400}
          sizes="50vw"
        />
      </Parallax>

      <Parallax speed={-1} className="self-center">
        <Image
          src="https://picsum.photos/400/600?random=10"
          alt="Image"
          width={400}
          height={600}
          sizes="50vw"
        />
      </Parallax>
    </>
  );
};

export default ImageList;
