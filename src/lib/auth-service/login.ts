import { ROUTES } from "@/constants/routes";
import { authClient } from "./config/auth-client";

import { type Login } from "@/schemas/auth/login.schema";

type LoginProps = Login & {
    callbackURL?: string;
}

export const loginUser = async (userData: LoginProps) => {
    return authClient.signIn.email({
        email: userData.email,
        password: userData.password,
        callbackURL: userData.callbackURL ?? ROUTES.PRIVATE.DASHBOARD,
    });
};