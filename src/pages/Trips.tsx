'use client';

import {useEffect, useState} from 'react';
import {getTrips, type Trip} from "../api/trips.ts";

export default function Trips() {
    const [trips, setTrips] = useState<Trip[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchTrips = async () => {
            try {
                const data = await getTrips();
                setTrips(data);
            } catch (err) {
                setError(err as Error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchTrips();
    }, []);

    if (isLoading) {
        return <p>Loading...</p>;
    }
    if (error) {
        return <p>Error: {error.message}</p>;
    }

    return(
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Trips List</h1>
            {trips.length === 0 ? (
                <p>No trips found.</p>
            ): (
                <ul className="space-y-4">
                    {trips.map((trip) => (
                        <li key={trip.id} className="p-4 border rounded-lg shadow hover:shadow-md transition">
                            <h2 className="text-xl font-semibold">{trip.title}</h2>
                            <p className="text-gray-600">{trip.description}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
