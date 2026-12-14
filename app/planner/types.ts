export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export type Hours = Partial<Record<Weekday | 'default', string>>;

export type Place = {
    id: string;
    name: string;
    name_local?: string;
    priority: number;
    type: string;
    lat: number;
    lon: number;
    duration: number;
    /** Ticket per adult. 0 = free, null = unknown. Attractions only. */
    price?: number | null;
    price_note?: string;
    avg_per_person?: number | null;
    price_level?: number | null;
    hours: Hours | null;
    hours_seasons?: { from: string; to: string; hours: Hours }[];
    closed: string[];
    closed_dates: string[];
    hours_note: string | null;
    tip: string | null;
    official_url: string | null;
    affiliate_url: string | null;
    image: string | null;
    /** For things that only exist part of the year, e.g. Christmas markets. */
    available?: { from: string; to: string };
    transport?: string;
    address?: string;
};

export type Ticket = {
    id: string;
    label: string;
    price: number;
    valid_hours: number | null;
};

export type City = {
    city: string;
    name: string;
    country: string;
    currency: string;
    center: { lat: number; lon: number };
    updated: string;
    priority_legend: Record<string, string>;
    food_per_day: { low: number; mid: number; high: number };
    transport: { tickets: Ticket[] };
    attractions: Place[];
    food: Place[];
};

export type FoodLevel = 'low' | 'mid' | 'high';

export type PlanState = {
    /** First day of the trip, YYYY-MM-DD, or null if not decided. */
    from: string | null;
    days: number;
    people: number;
    /** Place ids per day. May hold more days than `days`, so nothing is lost. */
    plan: string[][];
    flights: number;
    hotel: number;
    food: FoodLevel;
    transit: boolean;
};
