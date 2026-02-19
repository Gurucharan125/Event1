"use client";
import { useEffect, useState, useRef, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button, Card, CardBody, CardFooter, Spinner } from "@heroui/react";
import { getEventsAction } from "@/lib/actions/actions";

function EventList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);

  const sentinelRef = useRef(null);
  const pageRef = useRef(1);
  const loadingRef = useRef(false);
  const hasMoreRef = useRef(true);

  const fetchEvents = async () => {
    if (loadingRef.current || !hasMoreRef.current) return;

    loadingRef.current = true;
    setLoading(true);

    const { events: fetchedEvents, error: fetchError } =
      await getEventsAction(pageRef.current, 6);

    if (fetchError) {
      setError(fetchError);
    } else {
      const newEvents = fetchedEvents || [];
      setEvents((prev) => [...prev, ...newEvents]);

      if (newEvents.length < 6) {
        hasMoreRef.current = false;
        setHasMore(false);
      } else {
        pageRef.current += 1;
      }
    }

    loadingRef.current = false;
    setLoading(false);
  };

  useEffect(() => {
    // 🔹 RESET STATE ON MOUNT
    setEvents([]);
    setHasMore(true);
    setError(null);

    pageRef.current = 1;
    hasMoreRef.current = true;
    loadingRef.current = false;

    window.scrollTo(0, 0);

    fetchEvents();

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          !loadingRef.current &&
          hasMoreRef.current
        ) {
          fetchEvents();
        }
      },
      { threshold: 0.1 }
    );

    const sentinel = sentinelRef.current;
    if (sentinel) observer.observe(sentinel);

    return () => {
      if (sentinel) observer.unobserve(sentinel);
      observer.disconnect();
    };
  }, []);

  if (error) {
    return (
      <div className="text-center text-danger text-xl">
        Error loading events: {error}
      </div>
    );
  }

  if (!loading && events.length === 0) {
    return (
      <div className="text-center text-default-500 text-xl">
        No events found.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {events.map((event) => (
          <Card
            key={event.id}
            className="h-full hover:scale-[1.02] transition-transform duration-200"
          >
            <div className="relative w-full h-[200px]">
              <Image
                src={`https://picsum.photos/seed/${event.id}/500/300`}
                alt={event.name}
                fill
                style={{ objectFit: "cover" }}
                className="rounded-t-xl"
              />
            </div>

            <CardBody className="flex flex-col gap-2 p-4">
              <h2 className="text-xl font-bold truncate">{event.name}</h2>
              <p className="text-default-500 font-medium">
                {event.artist_name}
              </p>
              <p className="text-sm text-default-400">
                {new Date(event.date).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              {event.venue && (
                <p className="text-sm text-default-400">
                  {event.venue.city}, {event.venue.state}
                </p>
              )}
            </CardBody>

            <CardFooter className="pt-0">
              <Button
                as={Link}
                href={`/events/${event.slug}`}
                color="primary"
                variant="flat"
                className="w-full font-semibold"
              >
                View Details
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div ref={sentinelRef} className="h-4" />

      {loading && (
        <div className="flex justify-center items-center py-8">
          <Spinner size="lg" label="Loading more events..." />
        </div>
      )}

      {!hasMore && events.length > 0 && (
        <p className="text-center text-default-400 py-6">
          You've reached the end!
        </p>
      )}
    </>
  );
}

export default function Home() {
  return (
    <>
      <div className="relative w-auto h-[200px] mb-8">
        <Image
          src="/images/band/band_one.jpg"
          fill
          alt="band"
          style={{ objectFit: "cover" }}
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <h1 className="text-5xl font-bold text-white">Music Events</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-12">
        <Suspense
          fallback={
            <div className="flex justify-center items-center h-64">
              <Spinner size="lg" label="Loading events..." />
            </div>
          }
        >
          <EventList />
        </Suspense>
      </div>
    </>
  );
}

