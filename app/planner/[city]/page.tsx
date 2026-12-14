import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteNavbar from '@/app/components/SiteNavbar';
import { PageFooter } from '@/app/components/Footer';
import Planner from '../components/Planner';
import { plannerCities } from '../cities';

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(plannerCities).map((city) => ({ city }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { city: slug } = await params;
    const city = plannerCities[slug];
    if (!city) return {};
    const title = `Πρόγραμμα για ${city.accusative}: φτιάξτε το δικό σας ταξίδι`;
    const description = `Διαλέξτε αξιοθέατα στον χάρτη, στήστε το πρόγραμμά σας ανά ημέρα και δείτε το budget για ${city.accusative}. Χωρίς εγγραφή.`;
    const url = `https://travelmpomps.gr/planner/${slug}`;
    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: { title, description, url, siteName: 'Travelmpomps', locale: 'el_GR', type: 'website' },
    };
}

export default async function CityPlannerPage({ params }: Props) {
    const { city: slug } = await params;
    const city = plannerCities[slug];
    if (!city) notFound();

    return (
        <div className="min-h-screen bg-[#F8F6FE] print:bg-white">
            <div className="print:hidden">
                <SiteNavbar />
            </div>
            <main className="max-w-7xl mx-auto px-4 md:px-6 pt-22 md:pt-28 pb-10 print:p-0">
                <div className="mb-4 print:hidden">
                    <h1 className="text-2xl md:text-3xl font-bold">Πρόγραμμα για {city.accusative}</h1>
                    <p className="hidden sm:block text-sm text-[#70706F]">
                        Διαλέξτε σημεία, βάλτε τα σε σειρά και δείτε το κόστος. Αποθηκεύεται στον browser σας, χωρίς εγγραφή.
                        {city.guide && (
                            <>
                                {' '}
                                <Link href={city.guide} className="text-blue-600 underline">
                                    Διαβάστε και τον οδηγό μας
                                </Link>
                                .
                            </>
                        )}
                    </p>
                </div>
                <Planner city={city.data} slug={slug} mapsName={city.mapsName} />
            </main>
            <div className="print:hidden pb-16 lg:pb-0">
                <PageFooter />
            </div>
        </div>
    );
}
