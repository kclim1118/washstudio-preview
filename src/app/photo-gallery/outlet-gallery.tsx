"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { outletGalleries } from "./outlets";

const controls = "inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function OutletGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selection, setSelection] = useState({ outlet: 0, photo: 0 });
  const outlet = outletGalleries[selection.outlet];
  const photo = outlet.photos[selection.photo];

  function move(offset: number) {
    setSelection((current) => {
      const count = outletGalleries[current.outlet].photos.length;
      return { ...current, photo: (current.photo + offset + count) % count };
    });
  }

  return (
    <>
      <section className="bg-white py-16 sm:py-24" aria-labelledby="outlet-galleries-title">
        <div className="mx-auto max-w-7xl px-5">
          <h2 id="outlet-galleries-title" className="sr-only">Photo Gallery</h2>
          <div className="space-y-12 sm:space-y-16">
            {outletGalleries.map((group, outletIndex) => (
              <section key={group.slug} id={group.slug} className="scroll-mt-24" aria-labelledby={`${group.slug}-title`}>
                <Reveal>
                  <h3 id={`${group.slug}-title`} className="font-display mb-5 text-[clamp(1.75rem,3.2vw,2.5rem)] font-medium leading-tight tracking-[-0.02em] text-navy">
                    {group.title}
                  </h3>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                    {group.photos.map((image, photoIndex) => (
                      <button
                        key={image.src}
                        type="button"
                        aria-label={`View ${group.title} photo ${photoIndex + 1} of ${group.photos.length}`}
                        aria-haspopup="dialog"
                        onClick={() => {
                          setSelection({ outlet: outletIndex, photo: photoIndex });
                          dialogRef.current?.showModal();
                        }}
                        className="group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-[14px] bg-cyan-pale text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-deep sm:rounded-[20px]"
                      >
                        <Image src={image.src} alt="" fill sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" />
                        <span className="absolute bottom-2 right-2 flex size-8 items-center justify-center rounded-full bg-deep/80 text-white sm:bottom-3 sm:right-3 sm:size-9">
                          <Maximize2 size={16} aria-hidden="true" />
                        </span>
                      </button>
                    ))}
                  </div>
                </Reveal>
              </section>
            ))}
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-preview-title"
        className="fixed inset-0 m-auto max-h-[100dvh] w-[min(96vw,75rem)] max-w-none overflow-y-auto rounded-[20px] bg-deep p-4 text-white backdrop:bg-black/80 sm:p-6"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 id="gallery-preview-title" className="font-display text-xl font-medium sm:text-2xl">{outlet.title}</h2>
          <form method="dialog">
            <button type="submit" aria-label="Close photo viewer" className={controls}>
              <X size={21} aria-hidden="true" />
            </button>
          </form>
        </div>
        <div className="relative h-[56dvh] min-h-[12rem] sm:h-[68dvh]">
          <Image
            src={photo.src}
            alt={`${outlet.title} photo ${selection.photo + 1}`}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1280px) 1150px, 96vw"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="mt-4 flex items-center justify-between gap-4">
          <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className={controls}>
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <p aria-live="polite" className="text-sm text-white/85">{selection.photo + 1} / {outlet.photos.length}</p>
          <button type="button" onClick={() => move(1)} aria-label="Next photo" className={controls}>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  );
}
