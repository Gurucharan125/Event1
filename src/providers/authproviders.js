"use client"

import { SessionProvider } from "next-auth/react";

export function AuthProviders(props) {
    return (
        <SessionProvider>
            {props.children}
        </SessionProvider>
    );
}