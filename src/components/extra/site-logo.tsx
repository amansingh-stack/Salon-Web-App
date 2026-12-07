import { siteConfig } from "@/constants/config";
import Image from "next/image";

export default function SiteLogo(){
    return <>
        <div className="flex h-8 w-max items-center gap-2">
            <Image
                src={siteConfig.logo}
                alt={`${siteConfig.name} logo`}
                width={40}
                height={40}
                className="shrink-0 object-contain"
            />

            <span className="text-xl font-semibold uppercase">
                {siteConfig.name}
            </span>
        </div>
    </>
}