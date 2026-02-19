import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { options } from "../api/auth/[...nextauth]/options";

export default async function Dashboard() {
    const session = await getServerSession(options);

    // If not signed in, send to sign-in/register page,
    // and after sign-in come back here.
    if (!session) {
        redirect(`/register?callbackUrl=/dashboard`);
    }

    return (
        <div>
            <h1>Dashboard</h1>
        </div>
    );
}