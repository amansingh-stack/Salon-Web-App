import { ROUTES } from "@/constants/routes";
import { authClient } from "./config/auth-client";

import { type Register } from "@/schemas/auth/register.schema";

type RegisterProps = Register & {
    callbackURL?: string;
}

export const registerUser = async (userData: RegisterProps) => {
    return authClient.signUp.email({
        name: userData.fullName,
        email: userData.email,
        password: userData.password,
        callbackURL: userData.callbackURL ?? ROUTES.PRIVATE.DASHBOARD,
    });
};