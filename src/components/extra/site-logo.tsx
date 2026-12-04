import { siteConfig } from "@/config/config";
import Image from "next/image";

export default function SiteLogo() {
    return <>
        <div className="flex h-8 w-max items-center justify-start overflow-visible">
            <div className="relative size-8 origin-center scale-[1.2] aspect-square h-full w-auto shrink-0">
                <Image
                    src={siteConfig.logo}
                    alt="Site Icon"
                    width={32}
                    height={32}
                />
            </div>
            <div className="aspect-[0.3] h-full">
            </div>
            <div className="text-xl font-semibold">{siteConfig.name}</div>
        </div>
    </>
}