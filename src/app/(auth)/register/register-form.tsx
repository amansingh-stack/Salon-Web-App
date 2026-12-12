'use client';

import { useState } from "react";
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { type Register, registerSchema } from "@/schemas/auth/register.schema";
import { useRouter } from 'next/navigation';
import { ROUTES } from "@/constants/routes";

// UI Elements
import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { registerUser } from "@/lib/auth-service/register";

export default function RegisterForm() {

    const [formError, setFormError] = useState("");
    const router = useRouter();

    const {
        control,
        handleSubmit,
        formState: { isSubmitting }
    } = useForm<Register>({
        resolver: zodResolver(registerSchema),
        mode: "onTouched",
        defaultValues: {
            fullName: "",
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data: Register) => {
        setFormError('');
        try {
            const response = await registerUser(data);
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

            <Controller name="fullName" control={control} render={({ field, fieldState: { invalid, error } }) => (
                <Input
                    {...field}
                    isRequired
                    label="Name"
                    placeholder="Enter your name"
                    isInvalid={invalid}
                    hint={error?.message}
                    size="lg"
                />
            )} />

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

        <div className="flex flex-col gap-4">
            <Button color="primary" isLoading={isSubmitting} size="lg" type="submit">Register</Button>
        </div>

    </form >

}