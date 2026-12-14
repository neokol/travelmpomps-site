'use client';

import { money, type budget } from '../lib';
import type { City, FoodLevel, PlanState } from '../types';

type Props = {
    city: City;
    state: PlanState;
    result: ReturnType<typeof budget>;
    onChange: (patch: Partial<PlanState>) => void;
};

export default function BudgetPanel({ city, state, result, onChange }: Props) {
    const row = 'flex items-center justify-between gap-3 py-2 border-b border-gray-100';
    const field = 'w-28 rounded-md border border-gray-300 px-2 py-1 text-right';
    const levels: [FoodLevel, string][] = [
        ['low', 'Οικονομικά'],
        ['mid', 'Μέτρια'],
        ['high', 'Άνετα'],
    ];

    return (
        <section className="rounded-xl border border-gray-200 bg-white p-4 text-sm" aria-labelledby="budget-title">
            <h2 id="budget-title" className="text-lg font-bold mb-2">
                Budget για {state.people} {state.people === 1 ? 'άτομο' : 'άτομα'}, {state.days} {state.days === 1 ? 'ημέρα' : 'ημέρες'}
            </h2>

            <label className={row}>
                <span>Αεροπορικά (συνολικά)</span>
                <input type="number" min={0} inputMode="numeric" className={field} value={state.flights || ''} placeholder="0"
                    onChange={(e) => onChange({ flights: Math.max(0, Math.round(Number(e.target.value) || 0)) })} />
            </label>
            <label className={row}>
                <span>Διαμονή (συνολικά)</span>
                <input type="number" min={0} inputMode="numeric" className={field} value={state.hotel || ''} placeholder="0"
                    onChange={(e) => onChange({ hotel: Math.max(0, Math.round(Number(e.target.value) || 0)) })} />
            </label>
            <div className={row}>
                <span>Εισιτήρια αξιοθεάτων</span>
                <span>{money(result.tickets)}</span>
            </div>
            <div className={row}>
                <label className="flex items-center gap-2">
                    <span>Φαγητό</span>
                    <select className="rounded-md border border-gray-300 px-1 py-1" value={state.food}
                        onChange={(e) => onChange({ food: e.target.value as FoodLevel })}>
                        {levels.map(([key, label]) => (
                            <option key={key} value={key}>
                                {label} ({city.food_per_day[key]} €/άτομο τη μέρα)
                            </option>
                        ))}
                    </select>
                </label>
                <span>{money(result.food)}</span>
            </div>
            <div className={row}>
                <label className="flex items-center gap-2">
                    <input type="checkbox" checked={state.transit} onChange={(e) => onChange({ transit: e.target.checked })} />
                    <span>
                        Συγκοινωνία
                        {state.transit && result.transitLabel && <span className="text-[#70706F]"> ({result.transitLabel})</span>}
                    </span>
                </label>
                <span>{money(result.transit)}</span>
            </div>

            <div className="flex items-baseline justify-between pt-3">
                <span className="font-bold">Σύνολο</span>
                <span className="text-2xl font-bold text-[#F76808]">{money(Math.round(result.total))}</span>
            </div>
            <p className="text-right text-[#70706F]">{money(Math.round(result.perPerson))} το άτομο</p>

            <ul className="mt-3 text-xs text-[#70706F] list-disc pl-4 space-y-1">
                <li>Δεν περιλαμβάνεται η μεταφορά από και προς το αεροδρόμιο.</li>
                <li>Το φαγητό είναι ημερήσια εκτίμηση.</li>
                {result.unknownPrices > 0 && (
                    <li>Σημεία του προγράμματος χωρίς γνωστή τιμή (δεν υπολογίζονται): {result.unknownPrices}.</li>
                )}
                <li>Οι τιμές είναι ενδεικτικές. Ελέγξτε τις πριν κλείσετε.</li>
            </ul>
        </section>
    );
}
