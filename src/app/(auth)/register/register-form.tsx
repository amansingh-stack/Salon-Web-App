'use client';

import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { type Register, registerSchema } from "@/schemas/auth/register.schema";

// UI Elements
import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { registerUser } from "@/lib/auth-service/register";

export default function RegisterForm() {
    const {
        control,
        handleSubmit,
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
        try {
            const response = await registerUser(data);
        } catch (error) {
            // setFormError("An unexpected network error occurred. Please try again.")
            console.error('Registration failed:', error);
        }
    }

    return <form noValidate onSubmit={handleSubmit(onSubmit)} className="relative flex flex-col gap-6">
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
            <Button color="primary" size="lg" type="submit">Register</Button>
        </div>

    </form >

}