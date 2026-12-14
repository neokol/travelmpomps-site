import { Metadata } from 'next';
import SiteNavbar from '@/app/components/SiteNavbar';
import { PageFooter } from '@/app/components/Footer';
import StartForm from './components/StartForm';
import { comingSoon, plannerCities } from './cities';

const title = 'Planner ταξιδιού: φτιάξτε το πρόγραμμά σας';
const description = 'Διαλέξτε πόλη και ημερομηνίες, βάλτε αξιοθέατα σε πρόγραμμα ανά ημέρα και δείτε το budget. Δωρεάν και χωρίς εγγραφή.';
const url = 'https://travelmpomps.gr/planner';

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'Travelmpomps', locale: 'el_GR', type: 'website' },
};

export default function PlannerStartPage() {
    const cities = Object.entries(plannerCities).map(([slug, c]) => ({ slug, name: c.data.name }));

    return (
        <div className="min-h-screen bg-[#F8F6FE]">
            <SiteNavbar />
            <main className="max-w-xl mx-auto px-4 pt-28 pb-16">
                <h1 className="text-2xl md:text-3xl font-bold text-center mb-2">Φτιάξτε το δικό σας πρόγραμμα</h1>
                <p className="text-center text-[#70706F] mb-6">
                    Διαλέξτε αξιοθέατα από τις επιλογές μας, στήστε τις ημέρες σας και δείτε πόσο θα κοστίσει.
                </p>
                <StartForm cities={cities} comingSoon={comingSoon} />
            </main>
            <PageFooter />
        </div>
    );
}
