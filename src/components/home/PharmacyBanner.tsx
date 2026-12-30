import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const pharmacyCategories = [
  {
    title: "Medical Devices",
    description: "Everyday health monitoring",
    image: "/images/pharmacy/products/bp-monitor.webp",
    category: "medical-devices",
  },
  {
    title: "First Aid",
    description: "Essential care supplies",
    image: "/images/pharmacy/products/first-aid-kit.webp",
    category: "first-aid",
  },
  {
    title: "Personal Care",
    description: "Daily care essentials",
    image: "/images/pharmacy/products/moisturiser.webp",
    category: "personal-care",
  },
  {
    title: "Wellness",
    description: "Comfort and wellbeing",
    image: "/images/pharmacy/products/hot-water-bag.webp",
    category: "wellness",
  },
];

export default function PharmacyBanner() {
  return (
    <section className="overflow-hidden bg-primary-dark text-white">
      <Container>

        {/* Main pharmacy showcase */}

        <div className="grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">

          {/* Content */}

          <div className="relative z-10 lg:py-8">
            <h2 className="max-w-xl font-heading text-[36px] leading-[1.18] tracking-[-0.045em] sm:text-[46px] lg:text-[58px]">
              Care beyond the consultation.
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-[1.9] text-white/75">
              Medical devices, everyday healthcare
              essentials and personal care, thoughtfully
              brought together in one place.
            </p>

            <Button
              href="/pharmacy"
              variant="light"
              size="lg"
              className="mt-7"
            >
              Explore Pharmacy
            </Button>

            <p className="mt-5 text-xs text-white/60">
              Demonstration storefront. No actual sales.
            </p>
          </div>

          {/* Product composition */}

          <div className="group relative aspect-[5/4] overflow-hidden rounded-[20px] lg:aspect-[1.5/1]">
            <Image
              src="/images/pharmacy/pharmacy-banner.webp"
              alt="Illustrative collection of healthcare products"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
            />
          </div>
        </div>

        {/* Category navigation */}

        <div className="border-t border-white/15 pb-12 pt-8 lg:pb-16">

          <div className="mb-7 flex items-center justify-between gap-4">
            <h3 className="font-heading text-xl sm:text-2xl">
              Shop by category
            </h3>

            <Link
              href="/pharmacy"
              className="text-xs text-white/75 underline underline-offset-4 transition-colors hover:text-white sm:text-sm"
            >
              View all products
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-6">
            {pharmacyCategories.map((category) => (
              <Link
                key={category.category}
                href={`/pharmacy?category=${category.category}`}
                className="group block"
              >
                <div className="relative aspect-[16/11] overflow-hidden rounded-xl bg-sage-light">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                </div>

                <div className="pt-4">
                  <h4 className="text-sm font-semibold sm:text-base">
                    {category.title}
                  </h4>

                  <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                    {category.description}
                  </p>
                </div>

                <div className="mt-4 h-px w-full bg-white/15">
                  <div className="h-px w-0 bg-sage transition-all duration-500 group-hover:w-full" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}