'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FaList, FaMap, FaPrint, FaRoute, FaShareAlt, FaWallet } from 'react-icons/fa';
import {
    MAX_DAYS, MAX_PEOPLE, budget, dayDate, dayLabel, decodeParams, encodePlan, isIsoDate,
    loadSaved, money, overlapsTrip, sanitize, save,
} from '../lib';
import type { City, Place, PlanState } from '../types';
import BudgetPanel from './BudgetPanel';
import FocusCard from './FocusCard';
import Itinerary from './Itinerary';
import MapView from './MapView';
import PlaceList, { type Filter } from './PlaceList';
import PrintView from './PrintView';
import Stepper from './Stepper';

type Props = {
    city: City;
    slug: string;
    mapsName: string;
};

type Tab = 'map' | 'places' | 'plan' | 'budget';

export default function Planner({ city, slug, mapsName }: Props) {
    const all = useMemo(() => [...city.attractions, ...city.food], [city]);
    const byId = useMemo(() => new Map(all.map((p) => [p.id, p])), [all]);
    const known = useMemo(() => new Set(byId.keys()), [byId]);

    const [state, setState] = useState<PlanState | null>(null);
    // True while looking at someone else's link: nothing is saved over your own plan.
    const [shared, setShared] = useState(false);
    const [day, setDay] = useState(0);
    const [focusId, setFocusId] = useState<string | null>(null);
    const [filter, setFilter] = useState<Filter>('sights');
    const [query, setQuery] = useState('');
    const [tab, setTab] = useState<Tab>('map');
    const [notice, setNotice] = useState<string | null>(null);
    const loaded = useRef(false);
    const panes = useRef<HTMLDivElement>(null);

    // Load once, from the link or from this browser.
    useEffect(() => {
        if (loaded.current) return;
        loaded.current = true;

        const params = new URLSearchParams(window.location.search);
        const saved = loadSaved(slug, known);
        const fromLink = decodeParams(params);

        if (params.has('plan')) {
            const incoming = sanitize(fromLink, known);
            const hasOwn = !!saved && saved.plan.some((d) => d.length) && encodePlan(saved) !== encodePlan(incoming);
            setState(incoming);
            setShared(hasOwn);
            if (hasOwn) return;
        } else {
            // Coming from the start page: apply the new choices, keep the stops.
            setState(sanitize({ ...saved, ...fromLink }, known));
        }
        window.history.replaceState(null, '', window.location.pathname);
    }, [slug, known]);

    useEffect(() => {
        if (state && !shared) save(slug, state);
    }, [state, shared, slug]);

    const update = useCallback((patch: Partial<PlanState>) => {
        setState((s) => {
            if (!s) return s;
            const next = { ...s, ...patch };
            while (next.plan.length < next.days) next.plan = [...next.plan, []];
            return next;
        });
    }, []);

    const current = state ? Math.min(day, state.days - 1) : 0;

    const stopsByDay = useMemo<Place[][]>(
        () =>
            state
                ? state.plan.slice(0, state.days).map((ids) => ids.flatMap((id) => byId.get(id) ?? []))
                : [],
        [state, byId],
    );
    const stops = useMemo(() => stopsByDay[current] ?? [], [stopsByDay, current]);

    const dayOf = useMemo(() => {
        const map = new Map<string, number>();
        stopsByDay.forEach((list, i) => list.forEach((p) => map.set(p.id, i + 1)));
        return map;
    }, [stopsByDay]);

    const showChristmas = !!state && city.attractions.some((p) => p.type === 'christmas_market' && overlapsTrip(p, state));
    const activeFilter: Filter = filter === 'christmas' && !showChristmas ? 'sights' : filter;

    const visible = useMemo(() => {
        if (!state) return [];
        const q = query.trim().toLocaleLowerCase('el');
        return all
            .filter((p) => overlapsTrip(p, state))
            .filter((p) => {
                // Christmas markets have their own category.
                if (activeFilter === 'sights') return p.avg_per_person === undefined && p.type !== 'christmas_market';
                if (activeFilter === 'top') return p.priority === 1;
                if (activeFilter === 'free') return p.price === 0;
                if (activeFilter === 'food') return p.avg_per_person !== undefined;
                if (activeFilter === 'christmas') return p.type === 'christmas_market';
                return true;
            })
            .filter((p) => !q || `${p.name} ${p.name_local ?? ''}`.toLocaleLowerCase('el').includes(q))
            .sort((a, b) => a.priority - b.priority);
    }, [all, state, activeFilter, query]);

    const select = useCallback((id: string) => setFocusId(id), []);

    if (!state) return <p className="py-16 text-center text-[#70706F]">Φόρτωση…</p>;

    const toggle = (id: string) => {
        const planned = dayOf.has(id);
        // Remove it everywhere first, hidden days included, so it appears only once.
        const plan = state.plan.map((list) => list.filter((x) => x !== id));
        if (!planned) plan[current] = [...plan[current], id];
        update({ plan });
    };

    const move = (index: number, step: -1 | 1) => {
        const list = stops.map((p) => p.id);
        const target = index + step;
        [list[index], list[target]] = [list[target], list[index]];
        update({ plan: state.plan.map((d, i) => (i === current ? list : d)) });
    };

    const result = budget(city, state, stopsByDay);
    const focus = focusId ? byId.get(focusId) : undefined;

    const focusOnMap = (id: string) => {
        setFocusId(id);
        setTab('map');
    };

    const share = async () => {
        const url = `${window.location.origin}/planner/${slug}?${encodePlan(state)}`;
        setNotice(null);
        try {
            if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
                await navigator.share({ title: `Πρόγραμμα: ${city.name}`, url });
                return;
            }
            await navigator.clipboard.writeText(url);
            setNotice('Το link αντιγράφηκε. Στείλτε το όπου θέλετε.');
        } catch (error) {
            // Closing the share sheet is not an error worth showing.
            if ((error as Error).name !== 'AbortError') setNotice(url);
        }
    };

    const keepShared = () => {
        if (!window.confirm('Το δικό σας αποθηκευμένο πρόγραμμα θα αντικατασταθεί. Συνέχεια;')) return;
        setShared(false);
        window.history.replaceState(null, '', window.location.pathname);
    };

    const backToMine = () => {
        const saved = loadSaved(slug, known);
        if (saved) setState(saved);
        setShared(false);
        window.history.replaceState(null, '', window.location.pathname);
    };

    const clearAll = () => {
        if (window.confirm('Να σβηστούν όλα τα σημεία από το πρόγραμμα;')) {
            update({ plan: Array.from({ length: state.days }, () => []) });
        }
    };

    const pane = (name: Tab) => (tab === name ? 'block' : 'hidden');
    const action = 'flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold hover:border-[#F76808]';
    const tabs: [Tab, string, React.ReactNode][] = [
        ['map', 'Χάρτης', <FaMap key="i" aria-hidden="true" />],
        ['places', 'Σημεία', <FaList key="i" aria-hidden="true" />],
        ['plan', 'Πρόγραμμα', <FaRoute key="i" aria-hidden="true" />],
        ['budget', 'Budget', <FaWallet key="i" aria-hidden="true" />],
    ];

    return (
        <>
            <div className="print:hidden pb-20 lg:pb-0">
                <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <label className="flex items-center gap-2 text-sm text-[#70706F]">
                        Από
                        <input
                            type="date"
                            value={state.from ?? ''}
                            onChange={(e) => update({ from: isIsoDate(e.target.value) ? e.target.value : null })}
                            className="rounded-md border border-gray-300 bg-white px-2 py-1 text-[#2E2E2F]"
                        />
                    </label>
                    <Stepper label="Ημέρες" value={state.days} min={1} max={MAX_DAYS} onChange={(days) => update({ days })} />
                    <Stepper label="Άτομα" value={state.people} min={1} max={MAX_PEOPLE} onChange={(people) => update({ people })} />
                    <div className="flex flex-wrap gap-2 lg:ml-auto">
                        <button type="button" onClick={share} className={action}>
                            <FaShareAlt aria-hidden="true" /> Κοινοποίηση
                        </button>
                        <button type="button" onClick={() => window.print()} className={action}>
                            <FaPrint aria-hidden="true" /> Εκτύπωση ή PDF
                        </button>
                        <button type="button" onClick={clearAll} className="px-2 text-sm text-[#70706F] underline">
                            Καθαρισμός
                        </button>
                    </div>
                </div>

                {notice && (
                    <p role="status" className="mb-3 rounded-lg bg-[#FEECD5] p-3 text-sm break-all">
                        {notice}
                    </p>
                )}
                {shared && (
                    <div className="mb-3 rounded-lg bg-[#FEECD5] p-3 text-sm flex flex-wrap items-center gap-3">
                        <span className="flex-1 min-w-48">
                            Βλέπετε ένα πρόγραμμα που σας έστειλαν. Το δικό σας δεν έχει αλλάξει, και οι αλλαγές εδώ δεν αποθηκεύονται.
                        </span>
                        <button type="button" onClick={keepShared} className={action}>Κρατήστε αυτό</button>
                        <button type="button" onClick={backToMine} className={action}>Πίσω στο δικό μου</button>
                    </div>
                )}
                {!state.from && (
                    <p className="mb-3 text-xs text-[#70706F]">
                        Βάλτε ημερομηνία για να βλέπετε κλειστές ημέρες, ωράρια και εποχικές αγορές.
                    </p>
                )}

                <div ref={panes} className="scroll-mt-20 grid gap-4 lg:grid-cols-[270px_minmax(0,1fr)_300px] lg:h-[75vh] lg:min-h-[520px]">
                    <div className={`${pane('places')} lg:block lg:overflow-y-auto lg:pr-1`}>
                        <PlaceList
                            places={visible}
                            filter={activeFilter}
                            showChristmas={showChristmas}
                            query={query}
                            focusId={focusId}
                            dayOf={dayOf}
                            onFilter={setFilter}
                            onQuery={setQuery}
                            onFocus={focusOnMap}
                            onToggle={toggle}
                        />
                    </div>

                    <div className={`${tab === 'map' ? 'flex' : 'hidden'} lg:flex flex-col gap-3 min-h-0`}>
                        {/* "isolate" keeps the map's layers below the site menu. */}
                        <div className="isolate h-[55vh] lg:h-auto lg:flex-1 lg:min-h-0 overflow-hidden rounded-xl border border-gray-200">
                            <MapView center={city.center} places={visible} stops={stops} focusId={focusId} onSelect={select} />
                        </div>
                        {focus && (
                            /* On phones the card floats above the tab bar, so it is never off screen. */
                            <div className="fixed inset-x-2 bottom-16 z-40 max-h-[50vh] overflow-y-auto rounded-xl shadow-lg lg:static lg:max-h-[45%] lg:shadow-none">
                                <FocusCard
                                    place={focus}
                                    priority={city.priority_legend[focus.priority]}
                                    date={dayDate(state, dayOf.has(focus.id) ? dayOf.get(focus.id)! - 1 : current)}
                                    dayName={dayLabel(state, current)}
                                    plannedDay={dayOf.get(focus.id)}
                                    onToggle={() => toggle(focus.id)}
                                    onClose={() => setFocusId(null)}
                                />
                            </div>
                        )}
                    </div>

                    <div className={`${pane('plan')} lg:block lg:overflow-y-auto lg:pr-1`}>
                        <Itinerary
                            state={state}
                            day={current}
                            stops={stops}
                            mapsName={mapsName}
                            onDay={setDay}
                            onFocus={focusOnMap}
                            onMove={move}
                            onRemove={toggle}
                        />
                        <p className="mt-3 hidden lg:block text-right text-sm">
                            <a href="#budget" className="underline">Σύνολο ταξιδιού</a>:{' '}
                            <strong>{money(Math.round(result.total))}</strong>
                        </p>
                    </div>
                </div>

                <div id="budget" className={`${pane('budget')} lg:block mt-4 lg:max-w-xl scroll-mt-28`}>
                    <BudgetPanel city={city} state={state} result={result} onChange={update} />
                </div>

                <nav aria-label="Ενότητες planner" className="lg:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-4 border-t border-gray-200 bg-white">
                    {tabs.map(([key, label, icon]) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => {
                                setTab(key);
                                // Bring the chosen section to the top of the screen.
                                requestAnimationFrame(() => panes.current?.scrollIntoView({ block: 'start' }));
                            }}
                            aria-current={tab === key ? 'page' : undefined}
                            className={`flex flex-col items-center gap-1 py-2 text-xs font-semibold ${tab === key ? 'text-[#F76808]' : 'text-[#70706F]'}`}
                        >
                            {icon}
                            {label}
                        </button>
                    ))}
                </nav>
            </div>

            <PrintView title={`Πρόγραμμα: ${city.name}`} state={state} stopsByDay={stopsByDay} result={result} />
        </>
    );
}
