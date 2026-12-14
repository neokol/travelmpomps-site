import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://travelmpomps.gr';
    const destinations = [
        {
            slug: 'berlin',
            name: 'Berlin',
            lastUpdated: '2025-12-09'
        },
        {
            slug: 'barcelona',
            name: 'Barcelona',
            lastUpdated: '2025-12-09'
        },
        {
            slug: 'vienna',
            name: 'Vienna',
            lastUpdated: '2025-12-09'
        },
        {
            slug: 'bucharest',
            name: 'Bucharest',
            lastUpdated: '2025-12-09'
        },
        {
            slug: 'london',
            name: 'London',
            lastUpdated: '2025-12-09'
        },
        {
            slug: 'budapest',
            name: 'Budapest',
            lastUpdated: '2025-12-09'
        },
        {
            slug: 'krakow',
            name: 'Krakow',
            lastUpdated: '2025-12-09'
        },
        {
            slug: 'warsaw',
            name: 'Warsaw',
            lastUpdated: '2025-12-09'
        },
        {
            slug: 'rome',
            name: 'Rome',
            lastUpdated: '2025-12-09'
        },
        {
            slug: 'bologna',
            name: 'Bologna',
            lastUpdated: '2025-12-09'
        },
        {
            slug: 'madrid',
            name: 'Madrid',
            lastUpdated: '2026-03-12'
        },
        {
            slug: 'milan',
            name: 'Milan',
            lastUpdated: '2026-08-13'
        },
        {
            slug: 'wroclaw',
            name: 'Wroclaw',
            lastUpdated: '2026-08-25'
        },
        {
            slug: 'venice',
            name: 'Venice',
            lastUpdated: '2026-09-09'
        },
        {
            slug: 'prague',
            name: 'Prague',
            lastUpdated: '2026-09-09'
        },
        {
            slug: 'verona',
            name: 'Verona',
            lastUpdated: '2026-09-11'
        },
        {
            slug: 'bratislava',
            name: 'Bratislava',
            lastUpdated: '2026-09-21'
        }
    ];

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 1,
        },
        {
            url: `${baseUrl}/destinations`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        },
        ...destinations.map(dest => ({
            url: `${baseUrl}/destinations/${dest.slug}`,
            lastModified: new Date(dest.lastUpdated),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })),
        {
            url: `${baseUrl}/planner`,
            lastModified: new Date('2026-12-14'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/planner/vienna`,
            lastModified: new Date('2026-12-14'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: new Date('2025-07-31'),
            changeFrequency: 'yearly' as const,
            priority: 0.5,
        },
        {
            url: `${baseUrl}/privacy-policy`,
            lastModified: new Date('2026-08-25'),
            changeFrequency: 'yearly' as const,
            priority: 0.3,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: new Date('2026-10-12'),
            changeFrequency: 'weekly' as const,
            priority: 0.6,
        },
        {
            url: `${baseUrl}/blog/christougenna-londino`,
            lastModified: new Date('2026-12-14'),
            changeFrequency: 'yearly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/christougenniatikes-agores-vienni`,
            lastModified: new Date('2026-10-12'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/fthines-poleis-xristougenna-evropi`,
            lastModified: new Date('2026-11-12'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/xristougenna-voudapesti`,
            lastModified: new Date('2026-10-13'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/xristougenniatikes-agores-verolino`,
            lastModified: new Date('2026-10-19'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/dorean-aksiothea-londino`,
            lastModified: new Date('2026-10-27'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/protoxronia-evropi`,
            lastModified: new Date('2026-10-30'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/aposkeues-fthinotero-eisitirio`,
            lastModified: new Date('2026-11-02'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/xristougenniatiki-agora-praga`,
            lastModified: new Date('2026-11-12'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/xristougenna-krakovia`,
            lastModified: new Date('2026-11-12'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/monoimeri-bratislava-apo-vienni`,
            lastModified: new Date('2026-11-17'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/praga-i-voudapesti-xristougenna`,
            lastModified: new Date('2026-11-20'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/fthines-poleis-city-break-2027`,
            lastModified: new Date('2026-11-23'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog/kathara-deftera-2027-taksidi`,
            lastModified: new Date('2026-12-14'),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        }
    ]
}