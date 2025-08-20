'use client';

import { useState } from 'react';

export type EventItem = { id: string; name: string; date: string; description?: string };

export default function EventForm({ onAdd }: { onAdd: (item: EventItem) => void }) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const canSubmit = name.trim() !== '' && date !== '';

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!canSubmit) return;
        onAdd({
            id: crypto.randomUUID(),
            name: name.trim(),
            date,
            description: description.trim() || undefined,
        });
        setName('');
        setDate('');
        setDescription('');

  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-3xl border border-gray-200 bg-white/95 p-5 shadow-2xl select-none"
    >
      <h2 className="text-lg font-semibold select-none">Add an event</h2>

      <div>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Enter Event Name"
          className="w-full h-10 rounded-full bg-gray-100 border border-gray-200 px-4 text-sm placeholder:text-gray-500 outline-none focus:bg-white focus:border-gray-500 focus:ring-2 focus:ring-gray-500/30"
        />
      </div>

      <div>
        <input
          required
          value={date}
          onChange={(e) => setDate(e.target.value)}
          type="date"
                  className="w-full h-10 rounded-full bg-gray-100 border border-gray-200 px-4 text-sm outline-none focus:bg-white focus:border-gray-500 focus:ring-2 focus:ring-gray-500/30"
              />
          </div>

          <div>
              <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter Description (optional)"
                  rows={3}
                  className="w-full rounded-2xl bg-gray-100 border border-gray-200 px-4 py-2 text-sm placeholder:text-gray-500 outline-none focus:bg-white focus:border-gray-500 focus:ring-2 focus:ring-gray-500/30 resize-none"
              />
          </div>

          <button
              type="submit"
        disabled={!canSubmit}
        className="w-full h-10 rounded-full bg-red-500 text-white text-sm font-semibold hover:bg-red-600/90 shadow-md disabled:opacity-50 disabled:pointer-events-none"
      >
        Register
      </button>
    </form>
  );
}
