'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaHistory } from 'react-icons/fa';
import Link from 'next/link';
import { MAX_DAYS, MAX_PEOPLE, clamp, daysBetween, storageKey } from '../lib';
import Stepper from './Stepper';

type Props = {
    cities: { slug: string; name: string }[];
    comingSoon: string[];
};

export default function StartForm({ cities, comingSoon }: Props) {
    const router = useRouter();
    const [city, setCity] = useState(cities[0].slug);
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [days, setDays] = useState(3);
    const [people, setPeople] = useState(2);
    const [saved, setSaved] = useState<string[]>([]);

    useEffect(() => {
        try {
            setSaved(cities.filter((c) => window.localStorage.getItem(storageKey(c.slug))).map((c) => c.slug));
        } catch {
            // Storage blocked: there is simply nothing to continue.
        }
    }, [cities]);

    const wrongOrder = !!from && !!to && to < from;
    const fromDates = from && to && !wrongOrder ? daysBetween(from, to) + 1 : null;
    const tripDays = fromDates ?? days;
    const tooLong = tripDays > MAX_DAYS;

    const start = (event: React.FormEvent) => {
        event.preventDefault();
        if (wrongOrder) return;
        // "from" is sent even when empty, to clear the date of an older saved plan.
        const q = new URLSearchParams({ d: String(clamp(tripDays, 1, MAX_DAYS)), p: String(people), from });
        router.push(`/planner/${city}?${q}`);
    };

    const input = 'w-full rounded-lg border border-gray-300 bg-white px-3 py-2';
    const step = 'font-bold mb-2';

    return (
        <form onSubmit={start} className="rounded-2xl border border-gray-200 bg-white p-5 md:p-8 space-y-6">
            <fieldset>
                <legend className={step}>1. Πού θα πάτε;</legend>
                <div className="grid grid-cols-3 gap-3">
                    {cities.map((c) => (
                        <button
                            key={c.slug}
                            type="button"
                            onClick={() => setCity(c.slug)}
                            aria-pressed={city === c.slug}
                            className={`rounded-lg border-2 py-4 font-semibold ${city === c.slug ? 'border-[#F76808] bg-[#FEECD5]' : 'border-gray-200'}`}
                        >
                            {c.name}
                        </button>
                    ))}
                    {comingSoon.map((name) => (
                        <div key={name} className="rounded-lg border-2 border-dashed border-gray-200 py-3 text-center text-[#70706F]">
                            {name}
                            <span className="block text-xs">σύντομα</span>
                        </div>
                    ))}
                </div>
            </fieldset>

            <fieldset>
                <legend className={step}>2. Πότε;</legend>
                <div className="grid grid-cols-2 gap-3">
                    <label className="text-sm text-[#70706F]">
                        Από
                        <input type="date" className={input} value={from} onChange={(e) => setFrom(e.target.value)} />
                    </label>
                    <label className="text-sm text-[#70706F]">
                        Έως
                        <input type="date" className={input} value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} />
                    </label>
                </div>
                {wrongOrder && <p role="alert" className="mt-2 text-sm text-red-700">Η επιστροφή είναι πριν από την αναχώρηση.</p>}
                {tooLong && <p className="mt-2 text-sm text-[#70706F]">Το πρόγραμμα φτάνει τις {MAX_DAYS} ημέρες.</p>}
                {fromDates === null && (
                    <div className="mt-3">
                        <p className="text-sm text-[#70706F] mb-2">Δεν ξέρετε ακόμα; Διαλέξτε μόνο αριθμό ημερών.</p>
                        <Stepper label="Ημέρες" value={days} min={1} max={MAX_DAYS} onChange={setDays} />
                    </div>
                )}
            </fieldset>

            <fieldset>
                <legend className={step}>3. Πόσα άτομα;</legend>
                <Stepper label="Άτομα" value={people} min={1} max={MAX_PEOPLE} onChange={setPeople} />
            </fieldset>

            <button type="submit" disabled={wrongOrder} className="w-full rounded-lg bg-[#F76808] py-3 font-bold text-white disabled:opacity-50">
                Ξεκινήστε
            </button>

            {saved.map((slug) => (
                <Link key={slug} href={`/planner/${slug}`} className="flex items-center justify-center gap-2 text-sm underline">
                    <FaHistory aria-hidden="true" />
                    Συνεχίστε το αποθηκευμένο πρόγραμμα: {cities.find((c) => c.slug === slug)?.name}
                </Link>
            ))}
        </form>
    );
}
