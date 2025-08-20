'use client';

import { useEffect, useState } from 'react';
import EventForm, { EventItem } from '@/components/EventForm';
import EventCards from '@/components/EventCards';


const LS_KEY = 'events_v1';

export default function EventsPage() {
    const [events, setEvents] = useState<EventItem[]>([]);
    const [query, setQuery] = useState('');
    const filtered = query.trim()
        ? events.filter((e) =>
            (e.name + ' ' + (e.description ?? '')).toLowerCase().includes(query.toLowerCase())
        )
        : events;


    useEffect(() => {
        try {
            const raw = localStorage.getItem(LS_KEY);
            if (raw) setEvents(JSON.parse(raw));
        } catch {
        }
    }, []);

    function handleAdd(item: EventItem) {
        const next = [item, ...events];
        setEvents(next);
        try {
            localStorage.setItem(LS_KEY, JSON.stringify(next));
        } catch { }
    }

    function handleDelete(id: string) {
        const next = events.filter((e) => e.id !== id);
        setEvents(next);
        try {
            localStorage.setItem(LS_KEY, JSON.stringify(next));
        } catch { }
    }

    return (
        <main className="min-h-screen p-4 bg-gray-50 text-gray-500">
            <div className="mx-auto w-full max-w-6xl space-y-6">
                <h1 className="text-2xl font-semibold text-center">Mini Event Manager</h1>

                <div className="mx-auto w-full max-w-md">
                    <EventForm onAdd={handleAdd} />
                </div>
                <div className="mx-auto w-full max-w-md">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by name or description"
                        className="w-full h-10 rounded-full bg-gray-100 border border-gray-200 px-4 text-sm outline-none focus:bg-white focus:border-gray-500 focus:ring-2 focus:ring-gray-500/30"
                    />
                </div>


                {filtered.length === 0 ? (
                    <p className="text-center text-sm text-gray-500">
                        {query ? 'No matching events.' : 'No events yet. Add one above.'}
                    </p>
                ) : (
                    <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
                        {filtered.map((ev) => (
                            <EventCards key={ev.id} item={ev} onDelete={handleDelete} />
                        ))}
                    </div>
                )}

            </div>
        </main>
    );
}
