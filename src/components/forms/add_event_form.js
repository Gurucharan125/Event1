'use client'

import { useState, useEffect } from "react";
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
    Textarea,
} from "@heroui/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorHelper } from "@/components/utils";
import { createEventAction } from "@/lib/actions/actions";
import { getVenues } from "@/lib/models/venue";

export default function AddEventForm() {
    const [status, setStatus] = useState({ error: null, success: false });
    const [venues, setVenues] = useState([]);
    const [loadingVenues, setLoadingVenues] = useState(true);

    useEffect(() => {
        async function fetchVenues() {
            try {
                const { data, error } = await getVenues();
                if (error) {
                    console.error("Error fetching venues:", error);
                } else {
                    setVenues(data || []);
                }
            } finally {
                setLoadingVenues(false);
            }
        }
        fetchVenues();
    }, []);

    const formik = useFormik({
        initialValues: {
            name: "",
            artist_name: "",
            venue_id: "",
            date: "",
            description: "",
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Event name is required"),
            artist_name: Yup.string().required("Artist name is required"),
            venue_id: Yup.string().required("Venue is required"),
            date: Yup.string().required("Date is required"),
            description: Yup.string(),
        }),
        onSubmit: async (values) => {
            const formData = new FormData();
            Object.entries(values).forEach(([key, val]) => {
                formData.append(key, val);
            });

            const result = await createEventAction(null, formData);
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
                <h1 className="text-2xl font-bold">Add Event</h1>
                <p className="text-default-500 text-sm">Create a new event and link it to a venue.</p>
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
                            description="Event created successfully."
                        />
                    )}
                    <Divider />
                    <div className="flex flex-col gap-6">
                        <div>
                            <p className="text-sm font-semibold">Event Name</p>
                            <Input
                                type="text"
                                name="name"
                                labelPlacement="outside"
                                aria-label="Event Name"
                                placeholder="Enter event name"
                                variant="bordered"
                                {...formik.getFieldProps('name')}
                                {...errorHelper(formik, 'name')}
                            />
                        </div>
                        <div>
                            <p className="text-sm font-semibold">Artist Name</p>
                            <Input
                                type="text"
                                name="artist_name"
                                labelPlacement="outside"
                                aria-label="Artist Name"
                                placeholder="Enter artist name"
                                variant="bordered"
                                {...formik.getFieldProps('artist_name')}
                                {...errorHelper(formik, 'artist_name')}
                            />
                        </div>
                        <div>
                            <p className="text-sm font-semibold">Venue</p>
                            <Select
                                labelPlacement="outside"
                                placeholder={loadingVenues ? "Loading venues..." : "Select a venue"}
                                aria-label="Select Venue"
                                variant="bordered"
                                isLoading={loadingVenues}
                                selectedKeys={formik.values.venue_id ? [formik.values.venue_id] : []}
                                onSelectionChange={(keys) => formik.setFieldValue("venue_id", Array.from(keys)[0] || "")}
                                {...errorHelper(formik, 'venue_id')}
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
                                {venues.map((v) => (
                                    <SelectItem key={v.id} textValue={`${v.venue_name}, ${v.city}`}>
                                        {v.venue_name}, {v.city}
                                    </SelectItem>
                                ))}
                            </Select>
                        </div>
                        <div>
                            <p className="text-sm font-semibold">Event Date</p>
                            <Input
                                type="date"
                                name="date"
                                labelPlacement="outside"
                                aria-label="Event Date"
                                placeholder="Enter the date"
                                variant="bordered"
                                {...formik.getFieldProps('date')}
                                {...errorHelper(formik, 'date')}
                            />
                        </div>
                        <div>
                            <p className="text-sm font-semibold">Event Description</p>
                            <Textarea
                                name="description"
                                labelPlacement="outside"
                                aria-label="Event Description"
                                placeholder="Enter event description"
                                variant="bordered"
                                {...formik.getFieldProps('description')}
                                {...errorHelper(formik, 'description')}
                            />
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
                        Create Event
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}
