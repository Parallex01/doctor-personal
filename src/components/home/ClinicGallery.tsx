"use client";

import { useState } from "react";
import Image from "next/image";

import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";

import { clinicGallery } from "@/data/clinic";
import { cn } from "@/lib/utils";

export default function ClinicGallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  const [expanded, setExpanded] = useState(false);

  const activeImage = clinicGallery[activeIndex];

  function nextImage() {
    setActiveIndex(
      (index) => (index + 1) % clinicGallery.length
    );
  }

  function previousImage() {
    setActiveIndex(
      (index) =>
        (index - 1 + clinicGallery.length) %
        clinicGallery.length
    );
  }

  return (
    <div>
      {/* Main photograph */}

      <div className="group relative aspect-[16/10] overflow-hidden rounded-[24px] bg-sage-light lg:aspect-[2.15/1]">
        {clinicGallery.map((item, index) => (
          <Image
            key={item.id}
            src={item.image}
            alt={`Illustrative ${item.title.toLowerCase()}`}
            fill
            sizes="100vw"
            aria-hidden={index !== activeIndex}
            className={cn(
              "object-cover transition-[opacity,transform] duration-700",
              index === activeIndex
                ? "scale-100 opacity-100"
                : "scale-105 opacity-0"
            )}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Image caption */}

        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-5 p-5 sm:p-8 lg:p-10">
          <div className="text-white">
            <h3 className="font-heading text-xl sm:text-3xl">
              {activeImage.title}
            </h3>

            <p className="mt-2 hidden text-sm text-white/80 sm:block">
              {activeImage.description}
            </p>
          </div>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous photograph"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-primary sm:h-12 sm:w-12"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next photograph"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-primary sm:h-12 sm:w-12"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <button
          type="button"
          aria-label="Expand photograph"
          onClick={() => setExpanded(true)}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm hover:bg-black/50"
        >
          <Maximize2 size={17} />
        </button>
      </div>

      {/* Thumbnail navigation */}

      <div className="mt-5 grid grid-cols-3 gap-3 sm:gap-5">
        {clinicGallery.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
            className="group text-left"
          >
            <div
              className={cn(
                "relative aspect-[16/9] overflow-hidden rounded-xl bg-sage-light transition-all",
                activeIndex === index
                  ? "ring-2 ring-primary ring-offset-4"
                  : "opacity-70 hover:opacity-100"
              )}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="33vw"
                className="object-cover"
              />
            </div>

            <p
              className={cn(
                "mt-3 text-[11px] font-medium sm:text-sm",
                activeIndex === index
                  ? "text-primary-dark"
                  : "text-muted"
              )}
            >
              {item.title}
            </p>
          </button>
        ))}
      </div>

      {/* Expanded gallery */}

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Clinic photography gallery"
          tabIndex={-1}
          autoFocus
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setExpanded(false);
            }

            if (event.key === "ArrowRight") {
              nextImage();
            }

            if (event.key === "ArrowLeft") {
              previousImage();
            }
          }}
          onClick={() => setExpanded(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-5"
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setExpanded(false)}
            className="absolute right-6 top-6 z-20 rounded-full bg-white/10 p-3 text-white"
          >
            <X size={25} />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-6xl"
          >
            <div className="relative h-[65dvh] w-full">
              <Image
                src={activeImage.image}
                alt={activeImage.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="mt-5 flex items-center justify-between text-white">
              <button
                type="button"
                aria-label="Previous image"
                onClick={previousImage}
                className="rounded-full border border-white/30 p-3"
              >
                <ChevronLeft size={22} />
              </button>

              <p className="text-center text-sm">
                {activeImage.title}
              </p>

              <button
                type="button"
                aria-label="Next image"
                onClick={nextImage}
                className="rounded-full border border-white/30 p-3"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}