'use client';

import type { EventItem } from '@/components/EventForm';

type Props = {
    item: EventItem;
    onDelete: (id: string) => void;
};

function prettyDate(input: string) {
    const d = new Date(input);
    return isNaN(d.getTime()) ? input : d.toLocaleDateString();
}

export default function EventCards({ item, onDelete }: Props) {
    const desc = item.description?.trim() || 'No description available';

    return (
        <div className="relative overflow-hidden rounded-2xl bg-white text-gray-500 p-4 shadow-lg select-none ">
            {/* soft glow like the screenshot */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(800px_500px_at_-10%_10%,rgba(255,255,255,0.08),transparent_40%)]"
            />

            <div className="relative mb-3 flex w-full items-baseline justify-between gap-3">
                <div className="text-sm font-medium text-gray-900 truncate">{item.name}</div>
                <div className="text-xs text-gray-400 shrink-0">{prettyDate(item.date)}</div>
            </div>
            <p className="text-[15px] leading-relaxed relative">{desc}</p>

            <button
                type="button"
                onClick={() => onDelete(item.id)}
                className="relative mt-3 inline-flex items-center justify-center rounded-full bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600/90 shadow-md"
                aria-label={`Delete ${item.name}`}
            >
                Delete
            </button>
        </div>
    );
}
