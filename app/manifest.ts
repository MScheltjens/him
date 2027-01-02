import type { MetadataRoute } from "next";

import { siteDescription } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "HIM Schneider",
        short_name: "HIM Schneider",
        description: siteDescription,
        start_url: "/",
        display: "standalone",
        background_color: "#15314a",
        theme_color: "#15314a",
        icons: [
            {
                src: "/icon-192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/icon-512.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}
