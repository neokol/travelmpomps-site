import type { City, FoodLevel, Hours, Place, PlanState, Weekday } from './types';

export const MAX_DAYS = 14;
export const MAX_PEOPLE = 20;

export const storageKey = (city: string) => `travelmpomps:planner:${city}`;

export const clamp = (n: number, min: number, max: number) =>
    Math.min(max, Math.max(min, Math.round(Number.isFinite(n) ? n : min)));

/* ---------- dates ---------- */

const WEEKDAYS: Weekday[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const SHORT_DAY = ['Κυρ', 'Δευ', 'Τρί', 'Τετ', 'Πέμ', 'Παρ', 'Σάβ'];
const ON_DAY: Record<Weekday, string> = {
    mon: 'τη Δευτέρα',
    tue: 'την Τρίτη',
    wed: 'την Τετάρτη',
    thu: 'την Πέμπτη',
    fri: 'την Παρασκευή',
    sat: 'το Σάββατο',
    sun: 'την Κυριακή',
};

export const isIsoDate = (s: unknown): s is string =>
    typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

// Dates are handled in UTC so the visitor's time zone can't shift a day.
const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);

export const addDays = (iso: string, n: number) => {
    const d = toDate(iso);
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
};

export const daysBetween = (from: string, to: string) =>
    Math.round((toDate(to).getTime() - toDate(from).getTime()) / 86_400_000);

export const dayDate = (state: PlanState, index: number) =>
    state.from ? addDays(state.from, index) : null;

export const dayLabel = (state: PlanState, index: number) => {
    const iso = dayDate(state, index);
    if (!iso) return `Ημέρα ${index + 1}`;
    const d = toDate(iso);
    return `${SHORT_DAY[d.getUTCDay()]} ${d.getUTCDate()}/${d.getUTCMonth() + 1}`;
};

/* ---------- opening hours ---------- */

export type Opening = {
    status: 'open' | 'closed' | 'unknown';
    hours?: string;
    reason?: string;
};

const readableHours = (h: string) =>
    h === '24h' ? 'Όλο το 24ωρο' : h.replaceAll(',', ' και ').replaceAll('-', '–');

export function openingFor(place: Place, iso: string | null): Opening {
    if (!iso) {
        const h = place.hours?.default;
        return h ? { status: 'unknown', hours: readableHours(h) } : { status: 'unknown' };
    }
    if (place.available && (iso < place.available.from || iso > place.available.to)) {
        return { status: 'closed', reason: 'Δεν λειτουργεί αυτή την ημερομηνία' };
    }
    const monthDay = iso.slice(5);
    if (place.closed_dates?.includes(monthDay)) {
        return { status: 'closed', reason: 'Κλειστό αυτή την ημέρα' };
    }
    const key = WEEKDAYS[toDate(iso).getUTCDay()];
    if (place.closed?.includes(key)) {
        return { status: 'closed', reason: `Κλειστό ${ON_DAY[key]}` };
    }
    const season = place.hours_seasons?.find((s) => monthDay >= s.from && monthDay <= s.to);
    const table: Hours | null = season ? season.hours : place.hours;
    const h = table?.[key] ?? table?.default;
    return h ? { status: 'open', hours: readableHours(h) } : { status: 'unknown' };
}

/** Seasonal places are only offered when their dates overlap the trip. */
export function overlapsTrip(place: Place, state: PlanState) {
    if (!place.available) return true;
    if (!state.from) return false;
    const end = addDays(state.from, state.days - 1);
    return state.from <= place.available.to && end >= place.available.from;
}

/* ---------- walking ---------- */

export function walkMinutes(a: Place, b: Place) {
    const rad = (deg: number) => (deg * Math.PI) / 180;
    const dLat = rad(b.lat - a.lat);
    const dLon = rad(b.lon - a.lon);
    const h =
        Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
    const km = 2 * 6371 * Math.asin(Math.sqrt(h));
    // Streets are about 30% longer than the straight line; 4.5 km/h.
    const minutes = ((km * 1.3) / 4.5) * 60;
    return minutes > 10 ? Math.round(minutes / 5) * 5 : Math.max(1, Math.round(minutes));
}

/* ---------- formatting ---------- */

export const money = (n: number) =>
    `${new Intl.NumberFormat('el-GR', {
        minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
        maximumFractionDigits: 2,
    }).format(n)} €`;

export function duration(minutes: number) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (!h) return `${m}′`;
    const hours = h === 1 ? '1 ώρα' : `${h} ώρες`;
    return m ? `${hours} ${m}′` : hours;
}

export const isFood = (place: Place) => place.avg_per_person !== undefined;

export function priceLabel(place: Place) {
    if (isFood(place)) {
        if (place.avg_per_person != null) return `περίπου ${money(place.avg_per_person)}/άτομο`;
        return place.price_level ? '€'.repeat(place.price_level) : 'φαγητό';
    }
    if (place.price === 0) return 'δωρεάν';
    return place.price == null ? 'άγνωστη τιμή' : money(place.price);
}

/* ---------- Google Maps ---------- */

/** Walking directions for a day, split in parts because phones accept few stops per link. */
export function mapsLinks(stops: Place[], cityName: string) {
    const query = (p: Place) => `${(p.name_local ?? p.name).split('/')[0].trim()}, ${cityName}`;
    if (stops.length === 0) return [];
    if (stops.length === 1) {
        const q = new URLSearchParams({ api: '1', query: query(stops[0]) });
        return [`https://www.google.com/maps/search/?${q}`];
    }
    const links: string[] = [];
    for (let start = 0; start < stops.length - 1; start += 4) {
        const part = stops.slice(start, start + 5);
        const q = new URLSearchParams({
            api: '1',
            travelmode: 'walking',
            origin: query(part[0]),
            destination: query(part[part.length - 1]),
        });
        if (part.length > 2) q.set('waypoints', part.slice(1, -1).map(query).join('|'));
        links.push(`https://www.google.com/maps/dir/?${q}`);
    }
    return links;
}

/* ---------- budget ---------- */

export function budget(city: City, state: PlanState, stopsByDay: Place[][]) {
    const stops = stopsByDay.flat().filter((p) => !isFood(p));
    const tickets = stops.reduce((sum, p) => sum + (p.price ?? 0), 0) * state.people;
    const unknownPrices = stops.filter((p) => p.price == null).length;

    const food = city.food_per_day[state.food] * state.days * state.people;

    const day = city.transport.tickets.find((t) => t.valid_hours === 24);
    const week = city.transport.tickets.find((t) => t.valid_hours === 168);
    const options = [
        day && { price: day.price * state.days, label: `${state.days} × ${day.label}` },
        week && { price: week.price * Math.ceil(state.days / 7), label: `εισιτήριο ${week.label}` },
    ].filter((o) => !!o);
    const best = options.sort((a, b) => a.price - b.price)[0];
    const transit = state.transit && best ? best.price * state.people : 0;

    const total = state.flights + state.hotel + tickets + food + transit;
    return {
        tickets,
        unknownPrices,
        food,
        transit,
        transitLabel: best?.label,
        total,
        perPerson: total / state.people,
    };
}

/* ---------- saving and sharing ---------- */

export const emptyPlan = (): PlanState => ({
    from: null,
    days: 3,
    people: 2,
    plan: [[], [], []],
    flights: 0,
    hotel: 0,
    food: 'mid',
    transit: true,
});

const isFoodLevel = (v: unknown): v is FoodLevel => v === 'low' || v === 'mid' || v === 'high';

/** Turns anything (old storage, a hand-edited link) into a valid plan. */
export function sanitize(raw: Partial<PlanState>, known: Set<string>): PlanState {
    const base = emptyPlan();
    const days = clamp(Number(raw.days ?? base.days), 1, MAX_DAYS);
    const seen = new Set<string>();
    const plan = (Array.isArray(raw.plan) ? raw.plan : []).slice(0, MAX_DAYS).map((day) =>
        (Array.isArray(day) ? day : []).filter((id) => {
            if (!known.has(id) || seen.has(id)) return false;
            seen.add(id);
            return true;
        }),
    );
    while (plan.length < days) plan.push([]);
    const amount = (v: unknown) => clamp(Number(v ?? 0), 0, 1_000_000);
    return {
        from: isIsoDate(raw.from) ? raw.from : null,
        days,
        people: clamp(Number(raw.people ?? base.people), 1, MAX_PEOPLE),
        plan,
        flights: amount(raw.flights),
        hotel: amount(raw.hotel),
        food: isFoodLevel(raw.food) ? raw.food : base.food,
        transit: raw.transit !== false,
    };
}

/** Ids are separated by "." and days by "~", both safe inside a URL. */
export function encodePlan(state: PlanState) {
    const q = new URLSearchParams({
        d: String(state.days),
        p: String(state.people),
        plan: state.plan.slice(0, state.days).map((day) => day.join('.')).join('~'),
        food: state.food,
    });
    if (state.from) q.set('from', state.from);
    if (state.flights) q.set('f', String(state.flights));
    if (state.hotel) q.set('h', String(state.hotel));
    if (!state.transit) q.set('t', '0');
    return q.toString();
}

export function decodeParams(q: URLSearchParams): Partial<PlanState> {
    const out: Partial<PlanState> = {};
    if (q.has('d')) out.days = Number(q.get('d'));
    if (q.has('p')) out.people = Number(q.get('p'));
    if (q.has('from')) out.from = q.get('from');
    if (q.has('plan')) out.plan = q.get('plan')!.split('~').map((day) => day.split('.'));
    if (q.has('f')) out.flights = Number(q.get('f'));
    if (q.has('h')) out.hotel = Number(q.get('h'));
    if (q.has('food')) out.food = q.get('food') as FoodLevel;
    if (q.has('t')) out.transit = q.get('t') !== '0';
    return out;
}

/** Saved plan from this browser, or null. Storage can be blocked, so never throw. */
export function loadSaved(city: string, known: Set<string>): PlanState | null {
    try {
        const raw = window.localStorage.getItem(storageKey(city));
        return raw ? sanitize(JSON.parse(raw), known) : null;
    } catch {
        return null;
    }
}

export function save(city: string, state: PlanState) {
    try {
        window.localStorage.setItem(storageKey(city), JSON.stringify(state));
    } catch {
        // Private window or full storage: the plan still works until the tab closes.
    }
}
