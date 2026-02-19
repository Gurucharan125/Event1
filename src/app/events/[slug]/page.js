import { getEventAction } from "@/lib/actions/actions";
import { notFound } from "next/navigation";
import EventDetails from "./EventDetails";

export default async function EventPage({ params }) {
    const { slug } = await params;
    const { event, error } = await getEventAction(slug);

    if (error || !event) {
        notFound();
    }

    return (
        <>
            <EventDetails event={event} />
        </>
    )

}
