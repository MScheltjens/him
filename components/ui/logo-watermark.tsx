import Image from "next/image";

import { cn } from "@/lib/utils";

// Decorative emblem behind a section. The parent needs `relative isolate overflow-clip`
// (not `overflow-hidden`, which would break the scroll-driven animation).
export function LogoWatermark({ className }: { className?: string }) {
    return (
        <Image
            src="/logo/logo-icon.svg"
            alt=""
            width={940}
            height={940}
            aria-hidden
            className={cn(
                "scroll-drift pointer-events-none absolute -z-10 hidden size-[28rem] opacity-[0.045] select-none lg:block",
                className,
            )}
        />
    );
}
