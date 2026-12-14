'use client';

import { FaCheck, FaPlus } from 'react-icons/fa';
import { duration, priceLabel } from '../lib';
import type { Place } from '../types';

export type Filter = 'sights' | 'food' | 'top' | 'free' | 'christmas' | 'all';

type Props = {
    places: Place[];
    filter: Filter;
    showChristmas: boolean;
    query: string;
    focusId: string | null;
    /** Day number (1-based) for places already in the plan. */
    dayOf: Map<string, number>;
    onFilter: (f: Filter) => void;
    onQuery: (q: string) => void;
    onFocus: (id: string) => void;
    onToggle: (id: string) => void;
};

export default function PlaceList({ places, filter, showChristmas, query, focusId, dayOf, onFilter, onQuery, onFocus, onToggle }: Props) {
    const filters: [Filter, string][] = [
        ['sights', 'Αξιοθέατα'],
        ['food', 'Φαγητό'],
        ['top', 'Μην το χάσετε'],
        ['free', 'Δωρεάν'],
    ];
    if (showChristmas) filters.push(['christmas', 'Χριστούγεννα']);
    filters.push(['all', 'Όλα']);

    return (
        <div className="flex flex-col gap-3">
            <input
                type="search"
                value={query}
                onChange={(e) => onQuery(e.target.value)}
                placeholder="Belvedere, Naschmarkt"
                aria-label="Αναζήτηση σημείου"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            />
            <div className="flex flex-wrap gap-2">
                {filters.map(([key, label]) => (
                    <button
                        key={key}
                        type="button"
                        onClick={() => onFilter(key)}
                        aria-pressed={filter === key}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${filter === key ? 'bg-[#F76808] border-[#F76808] text-white' : 'bg-white border-gray-300'}`}
                    >
                        {label}
                    </button>
                ))}
            </div>
            <ul className="flex flex-col gap-2">
                {places.map((p) => {
                    const day = dayOf.get(p.id);
                    return (
                        <li
                            key={p.id}
                            className={`flex items-center gap-2 rounded-lg border bg-white p-2 ${focusId === p.id ? 'border-[#F76808]' : 'border-gray-200'}`}
                        >
                            <button type="button" onClick={() => onFocus(p.id)} className="flex-1 min-w-0 text-left">
                                <span className="block text-sm font-semibold leading-snug">{p.name}</span>
                                <span className="block text-xs text-[#70706F]">
                                    {priceLabel(p)} · {duration(p.duration)}
                                </span>
                            </button>
                            <button
                                type="button"
                                onClick={() => onToggle(p.id)}
                                aria-label={day ? `Αφαίρεση: ${p.name}` : `Προσθήκη: ${p.name}`}
                                title={day ? `Στην ημέρα ${day}. Πατήστε για αφαίρεση.` : 'Προσθήκη στο πρόγραμμα'}
                                className={`shrink-0 h-8 min-w-8 px-2 rounded-md flex items-center justify-center gap-1 text-xs font-semibold border ${day ? 'bg-[#FEECD5] border-[#F76808] text-[#2E2E2F]' : 'border-gray-300 hover:border-[#F76808]'}`}
                            >
                                {day ? (
                                    <>
                                        <FaCheck aria-hidden="true" /> {day}
                                    </>
                                ) : (
                                    <FaPlus aria-hidden="true" />
                                )}
                            </button>
                        </li>
                    );
                })}
                {places.length === 0 && <li className="text-sm text-[#70706F] p-2">Κανένα σημείο με αυτό το φίλτρο.</li>}
            </ul>
        </div>
    );
}
