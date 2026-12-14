import vienna from '@/app/data/planner/vienna.json';
import type { City } from './types';

/**
 * Cities that have a planner. To add one: drop its JSON in app/data/planner/
 * and add a line here.
 */
export const plannerCities: Record<
    string,
    {
        data: City;
        /** "για τη Βιέννη" */
        accusative: string;
        /** City name appended to Google Maps searches. */
        mapsName: string;
        guide?: string;
    }
> = {
    vienna: {
        data: vienna as unknown as City,
        accusative: 'τη Βιέννη',
        mapsName: 'Wien',
        guide: '/destinations/vienna',
    },
};

export const comingSoon = ['Ρώμη', 'Πράγα'];
