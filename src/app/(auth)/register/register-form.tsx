'use client';

import { useState } from "react";

import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { InputBase, TextField } from "@/components/base/input/input";
import { Label } from "@/components/base/input/label";
import { SocialButton } from "@/components/base/buttons/social-button";
import { Checkbox } from "@/components/base/checkbox/checkbox";

export default function RegisternForm() {
    const [password, setPassword] = useState("");

    return <>
        <form action="" className="relative flex flex-col gap-6">
            <div className="flex flex-col gap-5">
                <Input isRequired label="Email" placeholder="Enter your email" size="lg" />
                <TextField isRequired minLength={8} name="password" autoComplete="new-password" onChange={setPassword} size="lg">
                    <Label>Password</Label>
                    <InputBase type="password" placeholder="••••••••••••" />
                </TextField>
            </div>

            <div className="flex items-center">
                <Checkbox label="Remember for 30 days" size="sm" />
                <Button href="https://www.untitledui.com/" color="link-color" size="xs" className="ml-auto">Forgot password</Button>
            </div>

            <div className="flex flex-col gap-4">
                <Button color="primary" size="lg" type="submit">Sign in</Button>
                <SocialButton social="google" theme="brand">
                    Sign in with Google
                </SocialButton>
            </div>

        </form>
    </>
}