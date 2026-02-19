'use client'
import { Input, Button, Card, CardBody, CardHeader, Divider } from "@heroui/react";
import { useFormik } from "formik";
import { useState } from "react";
import * as Yup from "yup";
import { errorHelper } from "@/components/utils";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";


export default function Register() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || "/";
    const [formtype, setFormtype] = useState(false);
    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            password: "",
        },
        // Make "name" optional so Sign In (which hides the name field)
        // can submit without failing validation.
        validationSchema: Yup.object({
            name: Yup.string(),
            email: Yup.string()
                .email("Invalid email").required("Email is required"),
            password: Yup.string()
                .required("Password is required"),
        }),
        onSubmit: async (values) => {
            await submitForm(values);
        },

    });
    const submitForm = async (values) => {
        if (formtype) {
            // Extra guard: require name when registering
            if (!values.name) {
                alert("Name is required");
                return;
            }
            // Registration logic
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(values),
            });
            const data = await res.json();
            if (!res.ok) {
                alert(data.error || "Registration failed");
                return;
            }

            // Auto sign-in right after successful registration
            try {
                const result = await signIn('credentials', {
                    redirect: true,
                    callbackUrl: callbackUrl || "/",
                    email: values.email,
                    password: values.password,
                });

                // If there's an error, NextAuth will NOT redirect
                if (result?.error) {
                    alert("Registered, but auto sign-in failed: " + result.error);
                    setFormtype(false);
                    formik.resetForm();
                }
            } catch (err) {
                console.error("Auto sign-in after register failed:", err);
                alert("Registered, but auto sign-in failed. Please sign in manually.");
                setFormtype(false);
                formik.resetForm();
            }
        } else {
            // Sign In logic
            console.log("Attempting sign in for:", values.email);
            try {
                const result = await signIn('credentials', {
                    redirect: true,
                    callbackUrl: callbackUrl || "/",
                    email: values.email,
                    password: values.password,
                });

                // If sign-in fails, we stay on this page and show the error
                if (result?.error) {
                    console.error("Sign-in failed with error:", result.error);
                    alert("Sign-in failed: " + result.error);
                }
            } catch (err) {
                console.error("Critical Sign-in error:", err);
                alert("A critical error occurred: " + err.message);
            }
        }
    }



    const handleFormSubmit = () => {
        formik.handleSubmit();
    };
    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-64px)] p-4 bg-gray-50">
            <Card className="max-w-md w-full shadow-lg">
                <CardHeader className="flex flex-col gap-1 items-center pb-6">
                    <h1 className="text-2xl font-bold">
                        {formtype ? "Create Account" : "Sign In"}
                    </h1>
                    <p className="text-small text-default-500">
                        {formtype ? "Register to get started" : "Access your dashboard"}
                    </p>
                </CardHeader>
                <Divider />
                <CardBody className="py-8">
                    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
                        {formtype && (
                            <div>
                                <p>Name</p>
                                <Input
                                    type="text"
                                    placeholder="Enter your full name"
                                    variant="bordered"
                                    labelPlacement="outside"
                                    {...formik.getFieldProps('name')}
                                    {...errorHelper(formik, 'name')}
                                /></div>
                        )}
                        <div>
                            <p>Email</p>
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                variant="bordered"
                                labelPlacement="outside"
                                {...formik.getFieldProps('email')}
                                {...errorHelper(formik, 'email')}

                            /></div>
                        <div>
                            <p>Password</p>
                            <Input
                                type="password"
                                placeholder="Enter your password"
                                variant="bordered"
                                labelPlacement="outside"
                                {...formik.getFieldProps('password')}
                                {...errorHelper(formik, 'password')}

                            />
                        </div>

                        <div className="flex flex-col gap-3 mt-2">
                            <Button
                                color="secondary"
                                type="submit"
                                className="font-bold"
                                isLoading={formik.isSubmitting}
                            >
                                {formtype ? "Register" : "Sign In"}
                            </Button>

                            <Button
                                color="primary"
                                variant="light"
                                onPress={() => setFormtype(!formtype)}
                                className="text-small"
                            >
                                {formtype
                                    ? "Already have an account? Sign In"
                                    : "Don't have an account? Register"}
                            </Button>
                        </div>
                    </form>
                </CardBody>
            </Card>
        </div>
    );
} 