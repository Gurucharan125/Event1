import AddEventForm from "@/components/forms/add_event_form";

export default async function AddEvent() {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-start py-8 px-4 w-full">
            <AddEventForm />
        </div>
    );
}