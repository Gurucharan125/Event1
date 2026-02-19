'use client'
import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Posts() {
    const { status } = useSession();
    const router = useRouter();

    // If user is not signed in, send them to sign-in/register,
    // and then return back to /posts after successful login.
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push(`/register?callbackUrl=/posts`);
        }
    }, [status, router]);

    if (status === "loading") {
        return <p>Loading...</p>;
    }

    return (
        <p>Posts page - you are authenticated.</p>
    );
}