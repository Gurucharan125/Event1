'use client'

import { useState } from "react";
import {
    Card,
    CardHeader,
    CardBody,
    CardFooter,
    Input,
    Button,
    Divider,
    Select,
    SelectItem,
    Alert,
} from "@heroui/react";
import { states } from "@/components/states";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Label } from "@heroui/react";
import { errorHelper } from "@/components/utils";
import { createVenueAction } from "@/lib/actions/actions";

export default function AddVenueForm() {
    const [status, setStatus] = useState({ error: null, success: false });

    const formik = useFormik({
        initialValues: {
            address: "",
            zip_code: "",
            state: "",
            city: "",
        },
        validationSchema: Yup.object({
            address: Yup.string().required("Address is required"),
            zip_code: Yup.string()
                .required("Zip code is required")
                .matches(/^\d{6}$/, "Zip code must be exactly 6 digits"),
            state: Yup.string().required("State is required"),
            city: Yup.string().required("City is required"),
        }),
        onSubmit: async (values) => {
            const formData = new FormData();
            Object.entries(values).forEach(([key, val]) => {
                formData.append(key, val);
            });

            const result = await createVenueAction(null, formData);
            if (result.error) {
                setStatus({ error: result.error, success: false });
                if (result.errors) {
                    Object.keys(result.errors).forEach(key => {
                        formik.setFieldError(key, result.errors[key]);
                        formik.setFieldTouched(key, true, false);
                    });
                }
            } else {
                setStatus({ error: null, success: true });
                formik.resetForm();
            }
        }
    });

    return (
        <Card className="w-full max-w-2xl mx-auto shadow-lg border-2 border-default-300 rounded-xl">
            <CardHeader className="flex flex-col gap-1 px-8 pt-8 pb-0">
                <h1 className="text-2xl font-bold">Add Venue</h1>
                <p className="text-default-500 text-sm">Enter the venue details below.</p>
            </CardHeader>
            <form onSubmit={formik.handleSubmit}>
                <CardBody className="flex flex-col gap-5 px-8 py-6">
                    {status.error && (
                        <Alert
                            color="danger"
                            variant="flat"
                            title="Error"
                            description={status.error}
                        />
                    )}
                    {status.success && (
                        <Alert
                            color="success"
                            variant="flat"
                            title="Success"
                            description="Venue added successfully."
                        />
                    )}
                    <Divider />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
                        <div>
                            <p className="text-sm font-semibold">Venue Name</p>
                            <Input
                                type="text"
                                name="venue_name"
                                labelPlacement=""
                                aria-label="Venue Name"
                                placeholder="Enter the venue name"
                                variant="bordered"
                                {...formik.getFieldProps('venue_name')}
                                {...errorHelper(formik, 'venue_name')}
                                className="pb-2"
                            />
                        </div>
                        <div>
                            <p className="text-sm font-semibold">Address</p>
                            <Input
                                type="text"
                                name="address"
                                labelPlacement="outside"
                                aria-label="Address"
                                placeholder="Address, Street, Area, Landmark"
                                variant="bordered"
                                {...formik.getFieldProps('address')}
                                {...errorHelper(formik, 'address')}
                                description="Street address or landmark"
                                className="pb-2"
                            />
                        </div>
                        <div>
                            <p className="text-sm font-semibold">Zip Code</p>
                            <Input
                                type="text"
                                name="zip_code"
                                labelPlacement="outside"
                                aria-label="Zip Code"
                                placeholder="e.g. 123456"
                                variant="bordered"
                                {...formik.getFieldProps('zip_code')}
                                {...errorHelper(formik, 'zip_code')}
                                maxLength={6}
                            />
                        </div>
                        <div>
                            <p className="text-sm font-semibold">City</p>
                            <Input
                                type="text"
                                position="static"
                                name="city"
                                aria-label="City"
                                placeholder="Enter the city"
                                variant="bordered"
                                {...formik.getFieldProps('city')}
                                {...errorHelper(formik, 'city')}
                            />
                        </div>
                        <div>
                            <p className="text-sm font-semibold">State</p>
                            <Select
                                labelPlacement="outside"
                                placeholder="Select the state"
                                aria-label="Select State"
                                variant="bordered"
                                selectedKeys={formik.values.state ? [formik.values.state] : []}
                                onSelectionChange={(keys) => formik.setFieldValue("state", Array.from(keys)[0] || "")}
                                {...errorHelper(formik, 'state')}
                                classNames={{
                                    trigger: "opacity-100 text-left justify-start",
                                    value: "text-foreground text-left w-fit",
                                    selectorIcon: "static ml-1",
                                    listboxWrapper: "max-h-[300px]",
                                    listbox: "bg-white dark:bg-default-100 opacity-100",
                                }}
                                popoverProps={{
                                    classNames: {
                                        content: "bg-white dark:bg-default-100 opacity-100",
                                    },
                                }}
                            >
                                {states.map((s) => (
                                    <SelectItem key={s.abbreviation} textValue={s.name}>
                                        {s.name}
                                    </SelectItem>
                                ))}
                            </Select>
                        </div>
                    </div>
                </CardBody>
                <CardFooter className="flex justify-end gap-2 px-8 pb-8 pt-0">
                    <Button
                        type="submit"
                        color="primary"
                        size="lg"
                        isLoading={formik.isSubmitting}
                        className="font-semibold"
                    >
                        Add Venue
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}