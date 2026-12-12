'use client';

import { useState } from "react";
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { type Login, loginSchema } from "@/schemas/auth/login.schema";
import { useRouter } from 'next/navigation';
import { ROUTES } from "@/constants/routes";
import { loginUser } from "@/lib/auth-service/login";

// UI Elements
import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { Checkbox } from "@/components/base/checkbox/checkbox";

export default function RegisterForm() {

    const [formError, setFormError] = useState("");
    const router = useRouter();

    const {
        control,
        handleSubmit,
        formState: { isSubmitting }
    } = useForm<Login>({
        resolver: zodResolver(loginSchema),
        mode: "onTouched",
        defaultValues: {
            email: "",
            password: "",
            rememberMe: false,
        },
    });

    const onSubmit = async (data: Login) => {
        setFormError('');
        try {
            const response = await loginUser(data);
            if (response?.error) {
                setFormError(response?.error?.message ?? "Something went wrong");
                return;
            }
            router.push(ROUTES.PRIVATE.DASHBOARD);

        } catch (error) {
            setFormError("An unexpected network error occurred. Please try again.")
            console.error('Registration failed:', error);
        }
    }

    return <form noValidate onSubmit={handleSubmit(onSubmit)} className="relative flex flex-col gap-6">

        {formError && <div className="rounded-md bg-error-primary text-error-primary px-4 py-3 text-sm border-l-2 border-b-error">
            {formError}
        </div>
        }

        <div className="flex flex-col gap-5">

            <Controller name="email" control={control} render={({ field, fieldState: { invalid, error } }) => (
                <Input
                    {...field}
                    isRequired
                    type="email"
                    label="Email"
                    placeholder="Enter your email"
                    isInvalid={invalid}
                    hint={error?.message}
                    size="lg"
                />
            )} />

            <Controller name="password" control={control} render={({ field, fieldState: { invalid, error } }) => (
                <Input
                    {...field}
                    isRequired
                    validationBehavior="aria"
                    type="password"
                    autoComplete="new-password"
                    label="Password"
                    placeholder="••••••••••••"
                    isInvalid={invalid}
                    hint={error?.message}
                    size="lg"
                />
            )} />
        </div>

        <div className="flex items-center">
            <Controller
                name="rememberMe"
                control={control}
                render={({ field: { value, onChange, onBlur, name, ref, disabled } }) => (
                    <Checkbox
                        name={name}
                        ref={ref}
                        isSelected={Boolean(value)}
                        onChange={onChange}
                        onBlur={onBlur}
                        isDisabled={disabled}
                        label="Remember for 30 days"
                        size="sm"
                    />
                )}
            />

            <Button href={ROUTES.FORGOTPASSWORD} color="link-color" size="xs" className="ml-auto">Forgot password</Button>
        </div>

        <div className="flex flex-col gap-4">
            <Button color="primary" isLoading={isSubmitting} size="lg" type="submit">Register</Button>
        </div>

    </form >

}