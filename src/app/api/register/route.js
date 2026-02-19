import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { hashPassword } from "@/components/utils";

export async function POST(request) {
    try {
        const supabase = getSupabase();
        if (!supabase) {
            return NextResponse.json({ error: "Database not configured" }, { status: 500 });
        }
        const { email, password, name } = await request.json();

        // 1. Check if user already exists
        const { data: existingUser } = await supabase
            .from('users')
            .select('id')
            .eq('email', email)
            .single();

        if (existingUser) {
            return NextResponse.json({ error: "Email already in use" }, { status: 400 });
        }

        // 2. Hash the password
        const hashedPassword = await hashPassword(password);

        // 3. Insert new user
        const { error: insertError } = await supabase
            .from('users')
            .insert([
                { email, password: hashedPassword, name }
            ]);

        if (insertError) {
            console.error("Supabase insert error:", insertError.message);
            return NextResponse.json({ error: "Database error: " + insertError.message }, { status: 500 });
        }

        return NextResponse.json({ message: "User created successfully" }, { status: 201 });
    } catch (error) {
        console.error("Registration fatal error:", error);
        return NextResponse.json({ error: "Fatal error: " + error.message }, { status: 500 });
    }
}