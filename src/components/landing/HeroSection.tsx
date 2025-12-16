"use client";

import { Button } from "@mantine/core";
import { IconArrowRight, IconHeart } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-pink-100/50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-rose-100/50 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-pink-50/30 blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 mb-6">
              <IconHeart size={16} className="text-[#d6001c]" fill="#d6001c" />
              <span className="text-sm font-medium text-[#d6001c]">
                Made with love in Ethiopia
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              <span className="block">Blooming</span>
              <span className="block mt-2 animate-shimmer">Baby Clothing</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Discover our collection of beautiful, expandable baby clothes
              rooted in Ethiopian culture. Designed for growth, comfort, and
              style – because your little one deserves the best.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button
                component={Link}
                href="#products"
                size="lg"
                radius="xl"
                className="bg-[#d6001c] hover:bg-[#b50018] transition-all duration-300 shadow-lg shadow-[#d6001c]/25"
                rightSection={<IconArrowRight size={18} />}
              >
                Shop Collection
              </Button>
              <Button
                component={Link}
                href="#bundles"
                size="lg"
                radius="xl"
                variant="outline"
                className="border-[#d6001c] text-[#d6001c] hover:bg-[#d6001c]/5 transition-all duration-300"
              >
                View Gift Boxes
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-gray-200 pt-8">
              <div className="text-center lg:text-left">
                <p className="text-2xl font-bold text-[#d6001c] sm:text-3xl">
                  100%
                </p>
                <p className="text-sm text-gray-500 mt-1">Organic Cotton</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-2xl font-bold text-[#d6001c] sm:text-3xl">
                  0-3
                </p>
                <p className="text-sm text-gray-500 mt-1">Years Range</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-2xl font-bold text-[#d6001c] sm:text-3xl">
                  500+
                </p>
                <p className="text-sm text-gray-500 mt-1">Happy Families</p>
              </div>
            </div>
          </div>

          {/* Right Images */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative flex justify-center lg:justify-end">
              {/* Main image container */}
              <div className="relative w-full max-w-md lg:max-w-lg">
                {/* Background decorative card */}
                <div className="absolute inset-4 bg-pink-200/30 rounded-3xl transform rotate-3" />

                {/* Main product image */}
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-pink-200/50 border-4 border-white">
                  <Image
                    src="/photo_2025-12-16_20-00-04.jpg"
                    alt="Blooming Baby Gift Box - Premium baby clothing bundle with toys and accessories"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover"
                    priority
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>

                {/* Floating illustration card */}
                <div className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white animate-fade-in-up">
                  <Image
                    src="/Untitled9_20251212192135.png"
                    alt="Blooming Baby - Children illustration"
                    fill
                    sizes="160px"
                    className="object-cover object-top"
                  />
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
          aria-hidden="true"
          role="presentation"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
