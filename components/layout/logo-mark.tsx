import Image from "next/image";

import { site } from "@/data/site";

export function LogoMark() {
    return (
        <Image
            src="/logo/logo-header-hell.svg"
            alt={site.logoAlt}
            width={560}
            height={120}
            loading="eager"
            fetchPriority="high"
            className="h-10 w-auto lg:h-12"
        />
    );
}
