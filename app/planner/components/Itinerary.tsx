'use client';

import { Fragment } from 'react';
import { FaArrowDown, FaArrowUp, FaExclamationTriangle, FaMapMarkerAlt, FaTimes, FaWalking } from 'react-icons/fa';
import { dayDate, dayLabel, duration, mapsLinks, openingFor, priceLabel, walkMinutes } from '../lib';
import type { Place, PlanState } from '../types';

type Props = {
    state: PlanState;
    day: number;
    stops: Place[];
    mapsName: string;
    onDay: (day: number) => void;
    onFocus: (id: string) => void;
    onMove: (index: number, step: -1 | 1) => void;
    onRemove: (id: string) => void;
};

export default function Itinerary({ state, day, stops, mapsName, onDay, onFocus, onMove, onRemove }: Props) {
    const date = dayDate(state, day);
    const walking = stops.reduce((sum, p, i) => (i ? sum + walkMinutes(stops[i - 1], p) : 0), 0);
    const total = stops.reduce((sum, p) => sum + p.duration, 0) + walking;
    const links = mapsLinks(stops, mapsName);
    const small = 'w-7 h-7 flex items-center justify-center rounded border border-gray-200 text-xs disabled:opacity-25 hover:border-[#F76808]';

    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Ημέρες">
                {Array.from({ length: state.days }, (_, i) => (
                    <button
                        key={i}
                        type="button"
                        role="tab"
                        aria-selected={i === day}
                        onClick={() => onDay(i)}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${i === day ? 'bg-[#F76808] border-[#F76808] text-white' : 'bg-white border-gray-300'}`}
                    >
                        {dayLabel(state, i)}
                    </button>
                ))}
            </div>

            {stops.length === 0 && (
                <p className="rounded-lg border border-dashed border-gray-300 p-4 text-sm text-[#70706F]">
                    Διαλέξτε σημεία από τη λίστα ή από τον χάρτη για να στήσετε την ημέρα.
                </p>
            )}

            <ol className="flex flex-col gap-1">
                {stops.map((p, i) => {
                    const opening = openingFor(p, date);
                    return (
                        <Fragment key={p.id}>
                            {i > 0 && (
                                <li className="flex items-center gap-1 pl-3 text-xs text-[#70706F]">
                                    <FaWalking aria-hidden="true" /> περίπου {duration(walkMinutes(stops[i - 1], p))} με τα πόδια
                                    {walkMinutes(stops[i - 1], p) > 30 && ', καλύτερα με συγκοινωνία'}
                                </li>
                            )}
                            <li className="rounded-lg border border-gray-200 bg-white p-2">
                                <div className="flex gap-2">
                                    <span className="shrink-0 w-6 h-6 rounded-full bg-[#F76808] text-white text-xs font-bold flex items-center justify-center">
                                        {i + 1}
                                    </span>
                                    <button type="button" onClick={() => onFocus(p.id)} className="flex-1 min-w-0 text-left">
                                        <span className="block text-sm font-semibold leading-snug">{p.name}</span>
                                        <span className="block text-xs text-[#70706F]">
                                            {duration(p.duration)} · {priceLabel(p)}
                                        </span>
                                        <span className="block text-xs text-[#70706F]">
                                            {opening.status === 'closed' ? null : (opening.hours ?? 'Ωράριο άγνωστο')}
                                        </span>
                                    </button>
                                </div>
                                {opening.status === 'closed' && (
                                    <p className="mt-2 flex items-start gap-2 rounded-md bg-amber-100 text-amber-900 text-xs p-2">
                                        <FaExclamationTriangle className="mt-0.5 shrink-0" aria-hidden="true" />
                                        <span>
                                            {opening.reason}. {p.hours_note}
                                        </span>
                                    </p>
                                )}
                                <div className="mt-2 flex justify-end gap-1">
                                    <button type="button" className={small} disabled={i === 0} onClick={() => onMove(i, -1)} aria-label={`Πιο νωρίς: ${p.name}`}>
                                        <FaArrowUp aria-hidden="true" />
                                    </button>
                                    <button type="button" className={small} disabled={i === stops.length - 1} onClick={() => onMove(i, 1)} aria-label={`Πιο αργά: ${p.name}`}>
                                        <FaArrowDown aria-hidden="true" />
                                    </button>
                                    <button type="button" className={small} onClick={() => onRemove(p.id)} aria-label={`Αφαίρεση από την ημέρα: ${p.name}`}>
                                        <FaTimes aria-hidden="true" />
                                    </button>
                                </div>
                            </li>
                        </Fragment>
                    );
                })}
            </ol>

            {stops.length > 0 && (
                <>
                    <p className="text-xs text-[#70706F]">
                        Η ημέρα βγαίνει περίπου {duration(Math.round(total / 15) * 15)}, μαζί με το περπάτημα.
                    </p>
                    {links.map((href, i) => (
                        <a
                            key={href}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white py-2 text-sm font-semibold hover:border-[#F76808]"
                        >
                            <FaMapMarkerAlt aria-hidden="true" />
                            Άνοιγμα στο Google Maps{links.length > 1 ? ` (μέρος ${i + 1})` : ''}
                        </a>
                    ))}
                </>
            )}
        </div>
    );
}
