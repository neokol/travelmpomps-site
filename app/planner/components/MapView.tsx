'use client';

import { useEffect, useRef, useState } from 'react';
import type * as Leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Place } from '../types';

type Props = {
    center: { lat: number; lon: number };
    places: Place[];
    /** Stops of the selected day, in order. */
    stops: Place[];
    focusId: string | null;
    onSelect: (id: string) => void;
};

const icon = (L: typeof Leaflet, label: string | null, focused: boolean) => {
    const size = label ? 28 : focused ? 20 : 14;
    const color = label || focused ? '#F76808' : '#70706F';
    return L.divIcon({
        className: '',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        html: `<span style="display:flex;width:${size}px;height:${size}px;border-radius:50%;align-items:center;justify-content:center;background:${color};color:#fff;font:600 13px sans-serif;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)">${label ?? ''}</span>`,
    });
};

export default function MapView({ center, places, stops, focusId, onSelect }: Props) {
    const box = useRef<HTMLDivElement>(null);
    const map = useRef<Leaflet.Map | null>(null);
    const layer = useRef<Leaflet.LayerGroup | null>(null);
    const lib = useRef<typeof Leaflet | null>(null);
    const pendingFit = useRef(false);
    const stopsRef = useRef(stops);
    const [ready, setReady] = useState(false);
    stopsRef.current = stops;

    // Zoom so the whole day is visible. A hidden map has no size yet, so wait.
    const fit = useRef(() => {
        const m = map.current;
        const L = lib.current;
        if (!m || !L || !box.current) return;
        if (!box.current.clientWidth) {
            pendingFit.current = true;
            return;
        }
        pendingFit.current = false;
        const points = stopsRef.current.map((p) => [p.lat, p.lon] as [number, number]);
        if (points.length) m.fitBounds(L.latLngBounds(points), { padding: [40, 40], maxZoom: 16 });
    });

    useEffect(() => {
        let cancelled = false;
        let observer: ResizeObserver | undefined;

        // Leaflet needs the browser, so it is loaded only here.
        import('leaflet').then((module) => {
            if (cancelled || !box.current) return;
            const L = module.default;
            lib.current = L;
            map.current = L.map(box.current).setView([center.lat, center.lon], 14);
            L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            }).addTo(map.current);
            layer.current = L.layerGroup().addTo(map.current);
            observer = new ResizeObserver(() => {
                map.current?.invalidateSize();
                if (pendingFit.current) fit.current();
            });
            observer.observe(box.current);
            setReady(true);
        });

        return () => {
            cancelled = true;
            observer?.disconnect();
            map.current?.remove();
            map.current = null;
            setReady(false);
        };
    }, [center.lat, center.lon]);

    useEffect(() => {
        const L = lib.current;
        const group = layer.current;
        if (!ready || !L || !group) return;
        group.clearLayers();

        if (stops.length > 1) {
            L.polyline(
                stops.map((p) => [p.lat, p.lon] as [number, number]),
                { color: '#F76808', weight: 3, dashArray: '6 6' },
            ).addTo(group);
        }
        const order = new Map(stops.map((p, i) => [p.id, i + 1]));
        const all = new Map([...places, ...stops].map((p) => [p.id, p]));
        all.forEach((p) => {
            const n = order.get(p.id);
            L.marker([p.lat, p.lon], {
                icon: icon(L, n ? String(n) : null, p.id === focusId),
                title: p.name,
                zIndexOffset: p.id === focusId ? 1000 : n ? 500 : 0,
            })
                .on('click', () => onSelect(p.id))
                .addTo(group);
        });
    }, [ready, places, stops, focusId, onSelect]);

    const route = stops.map((p) => p.id).join('.');
    useEffect(() => {
        if (ready) fit.current();
    }, [ready, route]);

    const focus = [...places, ...stops].find((p) => p.id === focusId);
    useEffect(() => {
        if (ready && focus) map.current?.panTo([focus.lat, focus.lon]);
    }, [ready, focus]);

    return <div ref={box} className="h-full w-full" role="region" aria-label="Χάρτης" />;
}
