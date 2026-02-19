import AddVenueForm from "@/components/forms/add_venue_form";

export default async function AddVenue() {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-start py-8 px-4">
            <AddVenueForm />
        </div>
    );
}