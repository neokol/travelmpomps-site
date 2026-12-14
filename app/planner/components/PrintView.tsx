import { dayDate, dayLabel, duration, money, openingFor, priceLabel, walkMinutes, type budget } from '../lib';
import type { Place, PlanState } from '../types';

type Props = {
    title: string;
    state: PlanState;
    stopsByDay: Place[][];
    result: ReturnType<typeof budget>;
};

/** Hidden on screen; this is all that gets printed or saved as PDF. */
export default function PrintView({ title, state, stopsByDay, result }: Props) {
    return (
        <div className="hidden print:block text-black text-sm">
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="mb-4">
                {state.days} {state.days === 1 ? 'ημέρα' : 'ημέρες'}, {state.people} {state.people === 1 ? 'άτομο' : 'άτομα'} · travelmpomps.gr/planner
            </p>

            {stopsByDay.map((stops, day) => (
                <section key={day} className="mb-4">
                    <h2 className="text-lg font-bold border-b border-black mb-2">{dayLabel(state, day)}</h2>
                    {stops.length === 0 && <p>Ελεύθερη ημέρα.</p>}
                    <ol>
                        {stops.map((p, i) => {
                            const opening = openingFor(p, dayDate(state, day));
                            return (
                                <li key={p.id} className="mb-2 break-inside-avoid">
                                    {i > 0 && <p className="text-xs">↓ περίπου {duration(walkMinutes(stops[i - 1], p))} με τα πόδια</p>}
                                    <p className="font-bold">
                                        {i + 1}. {p.name}
                                        {p.name_local && p.name_local !== p.name ? ` (${p.name_local})` : ''}
                                    </p>
                                    <p className="text-xs">
                                        {duration(p.duration)} · {priceLabel(p)} ·{' '}
                                        {opening.status === 'closed' ? `ΠΡΟΣΟΧΗ: ${opening.reason}` : (opening.hours ?? 'Ωράριο άγνωστο')}
                                    </p>
                                    {p.tip && <p className="text-xs">{p.tip}</p>}
                                </li>
                            );
                        })}
                    </ol>
                </section>
            ))}

            <section className="break-inside-avoid">
                <h2 className="text-lg font-bold border-b border-black mb-2">Budget</h2>
                <p>Αεροπορικά: {money(state.flights)}</p>
                <p>Διαμονή: {money(state.hotel)}</p>
                <p>Εισιτήρια αξιοθεάτων: {money(result.tickets)}</p>
                <p>Φαγητό (εκτίμηση): {money(result.food)}</p>
                <p>Συγκοινωνία: {money(result.transit)}</p>
                <p className="font-bold mt-1">
                    Σύνολο: {money(Math.round(result.total))} ({money(Math.round(result.perPerson))} το άτομο)
                </p>
                <p className="text-xs mt-2">
                    Οι τιμές και τα ωράρια είναι ενδεικτικά. Χάρτης © OpenStreetMap στην ηλεκτρονική έκδοση.
                </p>
            </section>
        </div>
    );
}
