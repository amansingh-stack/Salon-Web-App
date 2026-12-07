import Image from 'next/image';
import { Button } from "@/components/base/buttons/button";
import SiteLogo from '@/components/extra/site-logo';
import AuthFooter from '@/components/extra/auth-footer';
import { ROUTES } from '@/constants/routes';
import LoginForm from './login-form';

export default function Login() {
    return (<>
        <section className="grid min-h-screen grid-cols-1 overflow-hidden bg-primary lg:grid-cols-2">
            <div className="flex flex-col bg-primary">
                <div className="flex flex-1 justify-center px-4 py-12 items-center md:px-8">
                    <div className="flex w-full flex-col gap-8 sm:max-w-90">
                        <div className="flex flex-col gap-6">
                            <SiteLogo />
                            <div className="flex flex-col gap-2 md:gap-3">
                                <h1 className="text-display-xs font-semibold text-primary md:text-display-sm">Welcome back!</h1>
                                <p className="text-md text-tertiary">Sign in to book treatments and manage your appointments.</p></div>
                        </div>

                        <LoginForm />

                        <div className="flex justify-center gap-1 text-center">
                            <span className="text-sm text-tertiary">Don't have an account?</span>
                            <Button href={routes.register} color="link-color" size="xs">Sign up</Button>
                        </div>
                    </div>
                </div>
                <AuthFooter />
            </div>
            <div className="relative overflow-hidden max-lg:hidden rounded-l-[80px]">
                <Image
                    src="/login-banner.webp"
                    fill={true} loading="lazy"
                    alt="Picture of the author"
                />
            </div>
        </section>
    </>);
}