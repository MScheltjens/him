import Image from "next/image";

import { site } from "@/data/site";

export function LogoMark() {
    return (
        // Container units keep the tagline aligned with the wordmark inside the SVG at any width.
        <span className="@container relative block w-65 max-w-full">
            <Image
                src="/logo/logo-header-hell.svg"
                alt={site.logoAlt}
                width={560}
                height={120}
                loading="eager"
                fetchPriority="high"
                className="h-auto w-full"
            />
            {/* The logo's alt text already contains the tagline. */}
            <span
                aria-hidden="true"
                className="absolute top-[69%] left-[25.8%] whitespace-nowrap text-[3.65cqw] leading-normal font-medium text-secondary"
            >
                {site.tagline}
            </span>
        </span>
    );
}
