import React from 'react';
import Image from 'next/image';
import { Metadata } from 'next';
import Link from "next/link";
import SiteNavbar from '@/app/components/SiteNavbar';
import { PageFooter } from '@/app/components/Footer';

const PAGE_URL = 'https://travelmpomps.gr/blog/christougenna-londino';
const LAST_UPDATED = '14 Δεκεμβρίου 2026';

export const metadata: Metadata = {
    // Τίτλος: Πρέπει να υποσχεθείς "τον απόλυτο οδηγό"
    title: "Χριστούγεννα στο Λονδίνο: Ο Απόλυτος Οδηγός & Tips (2026)",

    // Περιγραφή: Εδώ πρέπει να παίξεις με δυνατές λέξεις-κλειδιά:
    // Winter Wonderland, Regent Street (φώτα), Αγορές.
    description: "Χριστούγεννα στο Λονδίνο 2026: ημερομηνίες για το Winter Wonderland και τις χριστουγεννιάτικες αγορές, τα φώτα σε Oxford και Regent Street και διαδρομές με τα πόδια.",

    // Canonical URL
    alternates: {
        canonical: PAGE_URL,
    },

    // Open Graph (Social Media)
    openGraph: {
        title: 'Χριστούγεννα στο Λονδίνο 2026: Η απόλυτη μαγεία',
        description: 'Winter Wonderland, φώτα και αγορές. Δείτε πώς να οργανώσετε το τέλειο χριστουγεννιάτικο ταξίδι στο Λονδίνο.',
        url: PAGE_URL,
        siteName: 'Travelmpomps',
        locale: 'el_GR',
        type: 'article',
        images: [
            {
                url: '/blog_images/london-xmas-1.jpg',
                alt: 'Χριστουγεννιάτικος στολισμός στο Λονδίνο',
            },
        ],
    },
}

const sources = [
    { label: 'Time Out, London Christmas markets 2026: opening dates', href: 'https://www.timeout.com/london/news/christmas-market-opening-dates-2026-110626' },
    { label: 'Hyde Park Winter Wonderland, επίσημος ιστότοπος', href: 'https://hydeparkwinterwonderland.com/' },
    { label: 'London Travel Geek, Christmas lights walk 2026', href: 'https://www.londontravelgeek.co.uk/articles/christmas-lights-walk-london/' },
    { label: 'Globetotting, Free things to do in London at Christmas 2026', href: 'https://globetotting.com/free-things-to-do-in-london-at-christmas/' },
    { label: 'London The Inside, Ever After Garden', href: 'https://londontheinside.com/the-ever-after-garden/' },
];

function ChristmasLondon() {
    return (
        <div className="min-h-screen bg-[#F8F6FE]">
            {/* Hero */}
            <div className="relative w-full h-[50vh] md:h-[65vh]">
                <Image
                    src="/blog_images/london-xmas-1.jpg"
                    alt="Χριστουγεννιάτικος στολισμός στο Λονδίνο"
                    fill
                    priority
                    className="object-cover"
                    sizes="100vw"
                />
                <SiteNavbar variant="transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/60 flex items-center justify-center text-center px-4">
                    <h1 className="text-white text-3xl md:text-5xl font-bold max-w-3xl">Χριστούγεννα στο Λονδίνο: Μαγεία, Φώτα και Winter Wonderland</h1>
                </div>
            </div>

            <main className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-16 space-y-20">
                <div>
                    <p className="text-[#2E2E2F] mb-4 text-justify">
                        Το Λονδίνο είναι ένας από τους πιο δημοφιλείς προορισμούς για τα Χριστούγεννα, και όχι άδικα, αφού είναι γεμάτο στολισμούς, αγορές και εντυπωσιακά events. Οι περισσότερες αγορές του 2026 μένουν ανοιχτές μέχρι τις πρώτες μέρες του Ιανουαρίου, οπότε προλαβαίνετε και αν ταξιδέψετε μετά τα Χριστούγεννα.
                    </p>
                    <div className="my-6 rounded-xl bg-white border-l-4 border-[#F76808] shadow-sm p-5 text-[#2E2E2F]">
                        <strong>Προσοχή στις 25 Δεκεμβρίου:</strong> το μετρό και τα λεωφορεία του κεντρικού Λονδίνου δεν λειτουργούν, και το Winter Wonderland είναι κλειστό. Στις 26/12 ελέγξτε τα δρομολόγια στο{' '}
                        <a href="https://tfl.gov.uk/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">TfL</a>.
                    </div>
                    <p className="text-sm text-[#2E2E2F]/70">
                        Τελευταία ενημέρωση: {LAST_UPDATED}.
                    </p>
                </div>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                    <div className="prose prose-lg max-w-none h-full flex flex-col">
                        <h2 className="text-xl font-bold text-[#2E2E2F] mb-4">Χριστουγεννιάτικες Αγορές</h2>
                        <p className="text-[#2E2E2F] mb-4 text-justify">
                            Μερικές από τις μεγαλύτερες χριστουγεννιάτικες αγορές είναι:
                        </p>
                        <ul className="list-disc pl-6 mb-4 space-y-3 text-[#2E2E2F]">
                            <li>
                                <strong>Winter Wonderland (19/11 – 3/1):</strong> Βρίσκεται μέσα στο
                                Hyde Park και είναι μια από τις μεγαλύτερες αγορές του Λονδίνου. Η
                                είσοδος γίνεται με κράτηση ώρας και κοστίζει περίπου 1–8 λίρες ανάλογα
                                με τη μέρα, ενώ με αγορές άνω των 25 λιρών online είναι δωρεάν. Τα παιχνίδια
                                πληρώνονται έξτρα. Κλειστά στις 25/12.
                            </li>
                            <li>
                                <strong>Southbank Centre Winter Market (2/11 – 3/1):</strong> Στις όχθες
                                του Τάμεση θα βρείτε πολλές ξύλινες καλύβες. Η είσοδος είναι δωρεάν.
                                Κλειστή στις 25 και 31/12.
                            </li>
                            <li>
                                <strong>Leicester Square (31/10 – 3/1):</strong> Αγορά πάνω στην
                                διάσημη πλατεία με δωρεάν είσοδο και παγοδρόμιο γύρω από το άγαλμα του
                                Σαίξπηρ (με εισιτήριο).
                            </li>
                            <li>
                                <strong>Trafalgar Square (6/11 – 3/1):</strong> Πάνω στην εμβληματική
                                πλατεία θα βρείτε μια ακόμα αγορά, δίπλα στο μεγάλο χριστουγεννιάτικο
                                δέντρο, όπου συνήθως τραγουδούν κάλαντα.
                            </li>
                            <li>
                                <strong>Covent Garden (12/11 – αρχές Ιανουαρίου):</strong> Το Covent Garden
                                μεταμορφώνεται για τα Χριστούγεννα και θα βρείτε πολλά μαγαζιά στην
                                αγορά του.
                            </li>
                            <li>
                                <strong>Winter by the River, London Bridge (10/11 – 3/1):</strong> Ξύλινες
                                καλύβες με δώρα, χειροποίητα αντικείμενα και σνακ, με εκπληκτική θέα στη
                                Γέφυρα του Πύργου και τον Πύργο του Λονδίνου.
                            </li>
                            <li>
                                <strong>King&apos;s Cross (26/11 – 3/1):</strong> Η χειμερινή αγορά στην
                                Granary Square, δίπλα στο Coal Drops Yard.
                            </li>
                            <li>
                                <strong>Kingston (12/11 – 3/1):</strong> Βρίσκεται στο νοτιοδυτικό
                                Λονδίνο, σε μικρή απόσταση με τα πόδια από τη γέφυρα Kingston και το
                                Riverside Walk.
                            </li>
                            <li>
                                <strong>Greenwich (από 18/11):</strong> Λίγο πιο μακριά από τις κεντρικές
                                αγορές. Μη χάσετε την ευκαιρία να περπατήσετε στην ιστορική γειτονιά του
                                Greenwich δίπλα στον Τάμεση.
                            </li>
                            <li>
                                <strong>Borough Market (30/11 – τέλη Δεκεμβρίου):</strong> Η διάσημη αγορά
                                τροφίμων φοράει τα γιορτινά της.
                            </li>
                            <li>
                                <strong>Old Spitalfields Market (από 11/11):</strong> Η κλειστή αγορά του
                                Spitalfields με γιορτινό στολισμό και πρόγραμμα εορταστικών εκδηλώσεων.
                            </li>
                        </ul>
                        <p className="text-[#2E2E2F] mb-4 text-justify">
                            Στο <strong>Buckingham Palace</strong> λειτουργεί επίσης το χριστουγεννιάτικο
                            κατάστημα των Royal Mews (13/11 – 4/1), αν ψάχνετε ένα βασιλικό δώρο.
                        </p>
                    </div>

                    <div className="relative md:pl-6 h-full">
                        <div className="relative w-full aspect-[3/4] md:aspect-auto md:h-full rounded-2xl overflow-hidden shadow-lg">
                            <Image
                                src="/blog_images/london-xmas-2.jpg"
                                alt="Χριστουγεννιάτικες αγορές στο Λονδίνο"
                                fill
                                className="object-cover"
                                sizes="(min-width: 768px) 40vw, 100vw"
                            />
                        </div>
                    </div>
                </section>

                {/* Section 2 — image left, text right */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                    <div className="relative md:order-1 h-full">
                        <div className="relative w-full aspect-[3/4] md:aspect-auto md:h-full rounded-2xl overflow-hidden shadow-lg">
                            <Image
                                src="/blog_images/london-xmas-3.jpg"
                                alt="Χριστουγεννιάτικα φώτα στο Λονδίνο"
                                fill
                                className="object-cover"
                                sizes="(min-width: 768px) 40vw, 100vw"
                            />
                        </div>
                    </div>

                    <div className="prose prose-lg max-w-none md:order-2 h-full flex flex-col">
                        <h2 className="text-xl font-bold text-[#2E2E2F] mb-4">Χριστουγεννιάτικος στολισμός</h2>
                        <p className="text-[#2E2E2F] mb-4 text-justify">
                            Μερικά από τα σημεία στην πόλη όπου μπορείτε να δείτε τους εντυπωσιακούς
                            χριστουγεννιάτικους φωτισμούς, οι περισσότεροι μέχρι τις αρχές Ιανουαρίου:
                        </p>
                        <ul className="list-disc pl-6 mb-4 space-y-3 text-[#2E2E2F]">
                            <li><strong>Oxford Street:</strong> Φέτος τα φώτα έχουν θέμα Harry Potter, μαζί με τα κλασικά αστέρια, στον μακρύ εμπορικό δρόμο του Λονδίνου.</li>
                            <li><strong>Regent Street:</strong> Από τους πιο εμβληματικούς δρόμους της πόλης, με τους διάσημους φωτεινούς αγγέλους, που φέτος κλείνουν 10 χρόνια.</li>
                            <li><strong>Carnaby Street:</strong> Φέτος ο στολισμός έχει νοσταλγικό θέμα από τη δεκαετία του &apos;90. Ιδανικό σκηνικό για γιορτινή βόλτα και ψώνια στην καρδιά του Σόχο.</li>
                            <li><strong>Bond Street:</strong> Φωτισμοί εμπνευσμένοι από τα κοσμήματα του στέμματος και εντυπωσιακές βιτρίνες.</li>
                            <li><strong>Covent Garden:</strong> Με θέμα «The Theatre of Christmas», φώτα στην πλατεία και τους γύρω δρόμους και ζωντανές εμφανίσεις.</li>
                            <li><strong>West End:</strong> Piccadilly, Leicester Square και St Martin&apos;s Lane, φωτισμένα μέχρι τις 6 Ιανουαρίου.</li>
                            <li><strong>The Churchill Arms:</strong> Η διάσημη παμπ στο Kensington που κάθε χρόνο «βουλιάζει» στα φώτα και τα στολίδια.</li>
                            <li><strong>Ever After Garden (5/11 – 21/12):</strong> Ατμοσφαιρικός «κήπος» μνήμης με χιλιάδες φωτισμένα λευκά τριαντάφυλλα. Βρίσκεται πλέον στη Duke of York Square στο Chelsea, όχι στη Grosvenor Square. Η είσοδος είναι δωρεάν, με προαιρετική δωρεά υπέρ του Royal Marsden Cancer Charity.</li>
                            <li><strong>Marylebone Village:</strong> Η κομψή γειτονιά του Marylebone με ατμοσφαιρικό στολισμό γύρω από τη Marylebone High Street.</li>
                            <li><strong>Leadenhall Market:</strong> Από τα πιο ατμοσφαιρικά και όμορφα εορταστικά αξιοθέατα του Λονδίνου.</li>
                        </ul>
                    </div>
                </section>


                <section className="space-y-6">
                    <h2 className="text-xl font-bold text-[#2E2E2F] mb-4">Χριστουγεννιάτικες διαδρομές</h2>
                    <p className="text-[#2E2E2F] mb-4 text-justify">
                        Διαδρομές που μπορείτε να περπατήσετε μέσα στο Λονδίνο για να δείτε τους εντυπωσιακούς στολισμούς:
                    </p>
                    <p className="text-[#2E2E2F] mb-4 text-justify">
                        Ξεκινήστε από την <strong>Bond Street</strong> και στη συνέχεια βγείτε στην <strong>Davies Street</strong> για να φτάσετε στο <strong>Annabel&apos;s</strong> με τον εντυπωσιακό του στολισμό. Μετά περάστε από την <strong>Berkeley Square</strong>, που βρίσκεται ακριβώς από πίσω σας, και κατευθυνθείτε στην <strong>Bruton Street</strong> που οδηγεί στη <strong>New Bond Street</strong>. Εκεί βρίσκονται τα διάσημα καταστήματα της Chanel, Dior, Cartier και Ralph Lauren. Στη συνέχεια στρίψτε αριστερά στην <strong>Burlington Gardens</strong> και περπατήστε μέσα από τη στοά (<strong>Burlington Arcade</strong>) που οδηγεί στο <strong>Piccadilly</strong>, όπου θα βρείτε το <strong>Ritz</strong> και το <strong>Fortnum &amp; Mason</strong>, και τέλος πηγαίνετε στη <strong>Regent Street</strong> για τους διάσημους αγγέλους.
                    </p>
                    <p className="text-[#2E2E2F] mb-4 text-justify">
                        Μια ακόμα διαδρομή είναι να ξεκινήσετε από το <strong>Covent Garden</strong>, να συνεχίσετε στη <strong>Leicester Square</strong>, όπου βρίσκεται το παγοδρόμιο, μετά να κατεβείτε προς την <strong>Trafalgar Square</strong> και από εκεί στο <strong>Buckingham Palace</strong>. Μην παραλείψετε και το πολυκατάστημα <strong>Selfridges</strong> στην Oxford Street, που φέτος έχει βιτρίνες με θέμα «Christmas and the City».
                    </p>
                    <p className="text-[#2E2E2F] mb-4 text-justify">
                        Μια ακόμα μικρή διαδρομή είναι να ξεκινήσετε από την <strong>Oxford Street</strong>, να συνεχίσετε προς τη <strong>Regent Street</strong>, μετά στην <strong>Carnaby Street</strong>, με ένα πέρασμα από τη <strong>New Bond Street</strong>, και να φτάσετε στο <strong>Covent Garden</strong>.
                    </p>
                    <p className="text-[#2E2E2F] mb-4 text-justify">
                        Διαβάστε <Link href="/destinations/london" className="text-blue-600 hover:text-blue-700 hover:underline">εδώ</Link> τον αναλυτικό μας οδηγό για το Λονδίνο.
                    </p>
                    <p className="text-[#2E2E2F] mb-4 text-justify">
                        Το Λονδίνο είναι ακριβό — δείτε και τα <Link href="/blog/dorean-aksiothea-londino" className="text-blue-600 hover:text-blue-700 hover:underline">καλύτερα δωρεάν αξιοθέατα της πόλης</Link>.
                    </p>
                    <div className="relative w-full aspect-[5/2] md:aspect-[5/2] rounded-2xl overflow-hidden shadow-lg">
                        <Image
                            src="/blog_images/london-xmas-4.jpg"
                            alt="Χριστουγεννιάτικος στολισμός στο Λονδίνο"
                            fill
                            className="object-cover"
                            sizes="100vw"
                        />
                    </div>
                    <div className="pt-6 border-t border-gray-200">
                        <h2 className="text-xl font-bold text-[#2E2E2F] mb-3">Πηγές</h2>
                        <ul className="list-disc pl-6 space-y-1 text-sm text-[#2E2E2F]">
                            {sources.map((s) => (
                                <li key={s.href}>
                                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                                        {s.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

            </main>



            {/* Footer Section */}
            <div className="pt-70">
                <PageFooter />
            </div>
        </div>
    )

};

export default ChristmasLondon;
