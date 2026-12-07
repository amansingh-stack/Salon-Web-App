import { siteConfig } from "@/constants/config";

export default function AuthFooter(){
    return <footer className="hidden p-8 pt-11 lg:block">
        <p className="text-sm text-tertiary">© {siteConfig.name} {new Date().getFullYear()}</p>
    </footer>
}