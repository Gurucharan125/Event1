"use client";

import Image from "next/image";
import { Card, CardBody, Divider } from "@heroui/react";
import { states } from "@/components/states";

export function getStateName(abbreviation) {
    const state = states.find(s => s.abbreviation === abbreviation);
    return state ? state.name : abbreviation;
};

export default function EventDetails({ event }) {
    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <Card className="w-full">
                <div className="relative w-full h-[300px] md:h-[400px]">
                    <Image
                        src={`https://picsum.photos/seed/${event.id}/1200/600`}
                        alt={event.name}
                        fill
                        style={{ objectFit: "cover" }}
                        priority
                        className="rounded-t-xl"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-end">
                        <div className="p-6 md:p-8 text-white w-full">
                            <h1 className="text-3xl md:text-5xl font-bold mb-2">{event.name}</h1>
                            <p className="text-xl md:text-2xl text-default-200">{event.artist_name}</p>
                        </div>
                    </div>
                </div>

                <CardBody className="p-6 md:p-8 flex flex-col gap-6">
                    <div className="flex flex-wrap gap-4 items-center justify-between">
                        <div className="flex flex-col gap-1">
                            <span className="text-sm text-default-500 uppercase font-semibold">Date</span>
                            <span className="text-lg">{new Date(event.date).toLocaleDateString(undefined, {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                            })}</span>
                        </div>
                        {event.venue && (
                            <div className="flex flex-col gap-1 text-right">
                                <span className="text-sm text-default-500 uppercase font-semibold">Venue</span>
                                <span className="text-lg font-medium">{event.venue.venue_name}, {event.venue.state}</span>
                            </div>
                        )}
                    </div>

                    <Divider />

                    <div className="flex flex-col gap-4">
                        <h2 className="text-2xl font-bold">About the Event</h2>
                        <p className="text-default-700 whitespace-pre-wrap leading-relaxed">
                            {event.description || "No description available for this event."}
                        </p>
                    </div>

                    {event.venue && (
                        <div className="mt-4 p-4 bg-default-50 rounded-lg border border-default-200">
                            <h3 className="font-semibold text-lg mb-2">Location Details</h3>
                            <p>{event.venue.venue_name}</p>
                            <p>{event.venue.address}</p>
                            <p>{event.venue.city}, {getStateName(event.venue.state)}, {event.venue.zip_code}</p>
                        </div>
                    )}
                </CardBody>
            </Card>
        </div>
    );
}
