import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import { comparePassword } from "@/components/utils";
import { getSupabase } from "@/lib/supabase";


export const options = {
    providers: [
        GitHubProvider({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET,
        }),
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: {
                    label: "Email",
                    type: "email",
                    placeholder: "Enter your email"
                },
                password: {
                    label: "Password",
                    type: "password",
                    placeholder: "Password"
                },
            },
            async authorize(credentials) {
                console.log("Authorize attempt for:", credentials?.email);

                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Missing email or password");
                }

                // Query the 'users' table in our database
                const supabase = getSupabase();
                const { data: user, error } = await supabase
                    .from('users')
                    .select('*')
                    .eq('email', credentials.email)
                    .single();

                if (error) {
                    console.error("Supabase select error:", error.message);
                    throw new Error("Error checking user in database");
                }

                if (!user) {
                    console.log("No user found with email:", credentials.email);
                    throw new Error("Invalid email or password");
                }

                console.log("User found, comparing password...");
                const isPasswordValid = await comparePassword(credentials.password, user.password);

                if (!isPasswordValid) {
                    console.log("Password mismatch for:", credentials.email);
                    throw new Error("Invalid email or password");
                }

                console.log("Sign-in successful for:", credentials.email);
                return {
                    id: user.id,
                    email: user.email,
                    name: user.name || "User"
                };
            }
        }),
    ],
    theme: {
        colorScheme: "dark",
        brandColor: "#756754"
    },
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days
    },
    pages: {
        signIn: '/register',
    },
    secret: process.env.NEXTAUTH_SECRET,
    callbacks: {
        async jwt({ token, user, account }) {
            console.log("JWT Callback - Token:", !!token, "User:", !!user);
            if (user) {
                token.id = user.id;
                token.email = user.email;
            }
            return token;
        },
        async session({ session, token }) {
            console.log("Session Callback - Token:", !!token);
            if (token) {
                session.user.id = token.id;
                session.user.email = token.email;
            }
            return session;
        },
        async redirect({ url, baseUrl }) {
            // Allows relative callback URLs
            if (url.startsWith("/")) return `${baseUrl}${url}`
            // Allows callback URLs on the same origin
            else if (new URL(url).origin === baseUrl) return url
            return baseUrl
        }
    }

};
