import Image from 'next/image';
import { ROUTES } from '@/constants/routes';
import RegisterForm from './register-form';

// UI Elements
import AuthFooter from '@/components/extra/auth-footer';
import SiteLogo from '@/components/extra/site-logo';
import { Button } from "@/components/base/buttons/button";


export default function RegisterPage() {
    return (
        <section className="grid min-h-screen grid-cols-1 overflow-hidden bg-primary lg:grid-cols-2">
            <div className="flex flex-col bg-primary">
                <div className="flex flex-1 justify-center px-4 py-12 items-center md:px-8">
                    <div className="flex w-full flex-col gap-8 sm:max-w-90">
                        <div className="flex flex-col gap-6">
                            <SiteLogo />
                            <div className="flex flex-col gap-2 md:gap-3">
                                <h1 className="text-display-xs font-semibold text-primary md:text-display-sm">Let's get you started!</h1>
                                <p className="text-md text-tertiary">Create an account and book your favorite beauty treatments.</p></div>
                        </div>

                        <RegisterForm />

                        <div className="flex justify-center gap-1 text-center">
                            <span className="text-sm text-tertiary">Already have an account?</span>
                            <Button href={ROUTES.LOGIN} color="link-color" size="xs">Log in</Button>
                        </div>
                    </div>
                </div>
                <AuthFooter />
            </div>
            <div className="relative overflow-hidden max-lg:hidden rounded-l-[80px]">
                <Image
                    src="/login-banner.webp"
                    fill
                    priority
                    sizes="70vw"
                    className="object-cover"
                    alt="Salon interior"
                />
            </div>
        </section>
    );
}