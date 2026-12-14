'use client';

import { FaTimes } from 'react-icons/fa';
import { duration, openingFor, priceLabel } from '../lib';
import type { Place } from '../types';

type Props = {
    place: Place;
    priority: string | undefined;
    date: string | null;
    dayName: string;
    plannedDay: number | undefined;
    onToggle: () => void;
    onClose: () => void;
};

export default function FocusCard({ place, priority, date, dayName, plannedDay, onToggle, onClose }: Props) {
    const opening = openingFor(place, date);
    const link = 'text-blue-600 underline';
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-3 text-sm">
            <div className="flex items-start gap-2">
                <h3 className="flex-1 font-bold leading-snug">{place.name}</h3>
                <button type="button" onClick={onClose} aria-label="Κλείσιμο" className="p-1 text-[#70706F]">
                    <FaTimes aria-hidden="true" />
                </button>
            </div>
            <p className="text-xs text-[#70706F]">
                {priority && `${priority} · `}
                {priceLabel(place)} · {duration(place.duration)}
            </p>
            <p className="text-xs text-[#70706F]">
                {opening.status === 'closed' ? opening.reason : (opening.hours ?? 'Ωράριο άγνωστο')}
            </p>
            {place.tip && <p className="mt-2">{place.tip}</p>}
            {place.price_note && <p className="mt-1 text-xs text-[#70706F]">{place.price_note}</p>}
            {place.hours_note && <p className="mt-1 text-xs text-[#70706F]">{place.hours_note}</p>}
            {(place.address || place.transport) && (
                <p className="mt-1 text-xs text-[#70706F]">{[place.address, place.transport].filter(Boolean).join(' · ')}</p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    onClick={onToggle}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold ${plannedDay ? 'border border-gray-300' : 'bg-[#F76808] text-white'}`}
                >
                    {plannedDay ? `Αφαίρεση από την ημέρα ${plannedDay}` : `Προσθήκη: ${dayName}`}
                </button>
                {place.affiliate_url && (
                    <a href={place.affiliate_url} target="_blank" rel="sponsored noopener noreferrer" className={link}>
                        Εισιτήρια
                    </a>
                )}
                {place.official_url && (
                    <a href={place.official_url} target="_blank" rel="noopener noreferrer" className={link}>
                        Επίσημη σελίδα
                    </a>
                )}
            </div>
        </div>
    );
}
