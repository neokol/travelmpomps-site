import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { Metadata } from 'next';
import { FaTable, FaMapMarkedAlt, FaPiggyBank, FaVoteYea, FaQuestionCircle } from 'react-icons/fa';
import SiteNavbar from '@/app/components/SiteNavbar';
import { PageFooter } from '@/app/components/Footer';
import { TableOfContents } from '@/app/components/TableOfContents';
import { ResponsiveTable } from '@/app/components/ResponsiveTable';
import { PhotoPair } from '@/app/components/PhotoPair';

const PAGE_URL = 'https://travelmpomps.gr/blog/fthines-poleis-city-break-2027';
const HERO_IMAGE = '/blog_images/city-break-2027-1.jpg';
const LAST_UPDATED = '23 Νοεμβρίου 2026';

export const metadata: Metadata = {
    title: "Οι Πιο Φθηνές Πόλεις της Ευρώπης για City Break το 2027",
    description: "8 ευρωπαϊκές πόλεις για φθηνό city break το 2027, με πραγματικές τιμές από τις πιο πρόσφατες έρευνες κόστους. Πόσο κοστίζει ένα τριήμερο και τι να δείτε.",
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        title: 'Οι Πιο Φθηνές Πόλεις της Ευρώπης για City Break το 2027',
        description: 'Βουκουρέστι, Τίρανα, Βελιγράδι, Κισινάου, Κουτάισι, Βίλνιους, Βαρσοβία και Κρακοβία: τιμές, πτήσεις και τι να δείτε.',
        url: PAGE_URL,
        siteName: 'Travelmpomps',
        locale: 'el_GR',
        type: 'article',
        images: [
            {
                url: HERO_IMAGE,
                width: 1200,
                height: 630,
                alt: 'Φθηνές ευρωπαϊκές πόλεις για city break το 2027',
            },
        ],
    },
}

const tocItems = [
    { icon: <FaTable className="w-5 h-5" />, label: 'Οι 8 πόλεις με μια ματιά', targetId: 'pinakas' },
    { icon: <FaMapMarkedAlt className="w-5 h-5" />, label: 'Οι πόλεις μία-μία', targetId: 'poleis' },
    { icon: <FaPiggyBank className="w-5 h-5" />, label: 'Πώς να κρατήσετε χαμηλά το κόστος', targetId: 'kostos' },
    { icon: <FaVoteYea className="w-5 h-5" />, label: 'Η δική μας γνώμη', targetId: 'gnomi' },
    { icon: <FaQuestionCircle className="w-5 h-5" />, label: 'Συχνές ερωτήσεις', targetId: 'faq' },
];

const columns = [
    { key: 'city', label: 'Πόλη' },
    { key: 'cost', label: 'Κόστος διημέρου για 2 άτομα*' },
    { key: 'currency', label: 'Νόμισμα' },
    { key: 'flights', label: 'Πτήσεις από Ελλάδα' },
    { key: 'best', label: 'Ιδανική για' },
];

const overview = [
    { city: 'Βουκουρέστι', cost: 'περίπου 299 €', currency: 'Λέι Ρουμανίας', flights: 'Απευθείας με Tarom, Wizz Air, Aegean, από 150 € ανά άτομο', best: 'Νυχτερινή ζωή, αρχιτεκτονική' },
    { city: 'Τίρανα', cost: 'περίπου 304 €', currency: 'Λεκ Αλβανίας', flights: 'Απευθείας με Wizz Air, Aegean, 100–150 € ανά άτομο', best: 'Φαγητό, φθηνά ξενοδοχεία' },
    { city: 'Βελιγράδι', cost: 'περίπου 307 €', currency: 'Δηνάριο Σερβίας', flights: 'Απευθείας, περίπου 150–200 € ανά άτομο', best: 'Νυχτερινή ζωή, ποτάμια' },
    { city: 'Κισινάου', cost: 'Δεν μετρήθηκε στις έρευνες***', currency: 'Λέι Μολδαβίας', flights: 'Απευθείας με Aegean και Wizz Air· έχουν εμφανιστεί εισιτήρια από περίπου 50 € με επιστροφή (ελέγξτε)', best: 'Κρασί, κάτι διαφορετικό' },
    { city: 'Κουτάισι', cost: 'Δεν μετρήθηκε στις έρευνες***', currency: 'Λάρι Γεωργίας', flights: 'Απευθείας για Κουτάισι με Wizz Air, 100–150 € ανά άτομο', best: 'Φαγητό, κρασί, λουτρά' },
    { city: 'Βίλνιους', cost: 'περίπου 334 €', currency: 'Ευρώ', flights: 'Απευθείας με Ryanair (Απρίλιος–Οκτώβριος), 100–200 € ανά άτομο', best: 'Μπαρόκ παλιά πόλη, ήσυχο τριήμερο' },
    { city: 'Βαρσοβία', cost: 'περίπου 79 €/μέρα ανά άτομο**', currency: 'Ζλότι Πολωνίας', flights: 'Πολλές απευθείας επιλογές', best: 'Ιστορία, μουσεία' },
    { city: 'Κρακοβία', cost: 'περίπου 88 €/μέρα ανά άτομο**', currency: 'Ζλότι Πολωνίας', flights: 'Πολλές απευθείας επιλογές', best: 'Παλιά πόλη, μονοήμερες εκδρομές' },
];

type City = {
    title: string;
    body: React.ReactNode;
    dontMiss: React.ReactNode;
    guide?: { href: string; label: string };
};

const cities: City[] = [
    {
        title: 'Βουκουρέστι, Ρουμανία',
        body: (
            <>
                Το «μικρό Παρίσι» των Βαλκανίων έχει λεωφόρους της Belle Époque, ένα από τα μεγαλύτερα κτίρια του κόσμου (το <strong>Παλάτι του Κοινοβουλίου</strong>) και πολύ δυνατή νυχτερινή ζωή. Είναι η φθηνότερη πόλη της λίστας μας στην έρευνα της Post Office και η <strong>δεύτερη φθηνότερη</strong> της Ευρώπης στην έρευνα της Thomas Cook, με περίπου 66 € τη μέρα ανά άτομο. Πετάνε απευθείας Tarom, Wizz Air και Aegean, με εισιτήρια από περίπου 150 € το άτομο.
            </>
        ),
        dontMiss: <>την παλιά πόλη Lipscani, το βιβλιοπωλείο Cărturești Carusel και τα λουτρά <strong>Therme</strong>, λίγο έξω από την πόλη.</>,
        guide: { href: '/destinations/bucharest', label: 'το Βουκουρέστι' },
    },
    {
        title: 'Τίρανα, Αλβανία',
        body: (
            <>
                Η πιο φθηνή πόλη της Ευρώπης για ξενοδοχείο, σύμφωνα με την Post Office, και η <strong>φθηνότερη συνολικά</strong> στην έρευνα της Thomas Cook, με περίπου 59 € τη μέρα ανά άτομο. Τα Τίρανα έχουν αλλάξει πολύ τα τελευταία χρόνια, με χρωματιστά κτίρια, πεζόδρομους, μπαρ στη γειτονιά <strong>Blloku</strong> και φαγητό σε τιμές που δεν θα πιστεύετε. Με Wizz Air ή Aegean, το εισιτήριο πέφτει στα 100–150 € το άτομο, οπότε είναι ίσως η φθηνότερη επιλογή της λίστας συνολικά.
            </>
        ),
        dontMiss: <>την πλατεία Σκεντέρμπεη, τα μουσεία <strong>Bunk&apos;Art</strong> μέσα σε αντιπυρηνικά καταφύγια της κομμουνιστικής εποχής και το τελεφερίκ <strong>Dajti Ekspres</strong>.</>,
    },
    {
        title: 'Βελιγράδι, Σερβία',
        body: (
            <>
                Η πόλη όπου ο Σάβας συναντά τον Δούναβη, με τα πιο διάσημα <strong>splavovi</strong> (πλωτά μπαρ) της Ευρώπης. Το Βελιγράδι είναι ιδανικό αν σας αρέσει η νυχτερινή ζωή, και το φαγητό κοστίζει πολύ λιγότερο από ό,τι στην Αθήνα. Με απευθείας πτήσεις γύρω στα 150–200 € το άτομο, είναι από τις πιο ισορροπημένες επιλογές της λίστας.
            </>
        ),
        dontMiss: <>το φρούριο <strong>Kalemegdan</strong> στο ηλιοβασίλεμα, τη γειτονιά <strong>Skadarlija</strong> με τις παραδοσιακές ταβέρνες και τον ναό του Αγίου Σάββα.</>,
    },
    {
        title: 'Κισινάου, Μολδαβία',
        body: (
            <>
                Η πρωτεύουσα της Μολδαβίας είναι από τις λιγότερο γνωστές πρωτεύουσες της Ευρώπης, και ακριβώς γι&apos; αυτό παραμένει τόσο φθηνή. Δεν θα τη βρείτε στις μεγάλες έρευνες κόστους, αλλά η Μολδαβία είναι σταθερά από τις φθηνότερες χώρες της Ευρώπης σε φαγητό και διαμονή. Ο πραγματικός λόγος να πάτε όμως είναι το <strong>κρασί</strong>. Πετάνε απευθείας η Aegean και η Wizz Air, σε περίπου 2 ώρες.
            </>
        ),
        dontMiss: <>τις υπόγειες κάβες <strong>Cricova</strong>, με δεκάδες χιλιόμετρα σήραγγες που τις γυρίζετε με αυτοκίνητο, το <strong>Mileștii Mici</strong>, που έχει τη μεγαλύτερη συλλογή κρασιών στον κόσμο κατά το βιβλίο Γκίνες, και το μοναστήρι <strong>Orheiul Vechi</strong>, χτισμένο μέσα σε βράχο.</>,
    },
    {
        title: 'Γεωργία: Κουτάισι',
        body: (
            <>
                Οι φθηνές πτήσεις της Wizz Air (περίπου 100–150 € το άτομο) πάνε στο <strong>Κουτάισι</strong>, όχι στην Τιφλίδα. Η Τιφλίδα απέχει περίπου 3–4 ώρες με τρένο ή λεωφορείο, οπότε <strong>υπολογίστε 4–5 μέρες</strong> αν θέλετε να δείτε και τις δύο πόλεις.
                <br /><br />
                <strong>Κουτάισι:</strong> μικρή και χαλαρή πόλη, ιδανική βάση για φύση. Κοντά βρίσκονται το μοναστήρι <strong>Gelati</strong> (μνημείο UNESCO), το σπήλαιο <strong>Prometheus</strong> και το φαράγγι <strong>Martvili</strong>.
                <br /><br />
                <strong>Τιφλίδα:</strong> η πρωτεύουσα, με παλιά πόλη, θειούχα λουτρά και ζωντανή νυχτερινή ζωή. Σύμφωνα με την Bounce (2025), που την ανέδειξε την πιο οικονομική πόλη ανάμεσα σε 70 ευρωπαϊκές, μια μπίρα κοστίζει περίπου 2 €, ένα δείπνο τριών πιάτων για δύο περίπου 38 € και μια διαδρομή με τα μέσα κάτω από 0,50 €.
            </>
        ),
        dontMiss: <>τα λουτρά στο <strong>Abanotubani</strong>, το τελεφερίκ για το φρούριο <strong>Narikala</strong> και τα <strong>khachapuri</strong> και <strong>khinkali</strong>. Η Γεωργία είναι επίσης από τις παλαιότερες χώρες παραγωγής κρασιού στον κόσμο.</>,
    },
    {
        title: 'Βίλνιους, Λιθουανία',
        body: (
            <>
                Μια από τις μεγαλύτερες μπαρόκ παλιές πόλεις της Βόρειας Ευρώπης, προστατευμένη από την UNESCO. Το Βίλνιους είναι ήσυχο και ιδανικό για ένα χαλαρό τριήμερο. Βγήκε φθηνότερο και στις δύο έρευνες.
                <br /><br />
                <strong>Πότε να πάτε:</strong> οι απευθείας πτήσεις της Ryanair από την Αθήνα πετάνε μόνο <strong>Απρίλιο με Οκτώβριο</strong>, με τιμές περίπου 100–200 € το άτομο. Τον χειμώνα θα χρειαστείτε ανταπόκριση.
            </>
        ),
        dontMiss: <>την ανεξάρτητη «δημοκρατία» του <strong>Užupis</strong> με το δικό της σύνταγμα, τον Πύργο του Γεδιμίνα και τη μονοήμερη στο κάστρο του <strong>Trakai</strong> πάνω σε λίμνη.</>,
    },
    {
        title: 'Βαρσοβία, Πολωνία',
        body: (
            <>
                Η Βαρσοβία ξαναχτίστηκε σχεδόν από το μηδέν μετά τον Β&apos; Παγκόσμιο Πόλεμο, και η παλιά της πόλη είναι σήμερα μνημείο UNESCO. Στην έρευνα της Thomas Cook ήταν <strong>4η φθηνότερη</strong> στην Ευρώπη, με περίπου 79 € τη μέρα ανά άτομο.
            </>
        ),
        dontMiss: <>το <strong>Μουσείο της Εξέγερσης της Βαρσοβίας</strong>, το πάρκο <strong>Łazienki</strong> και τα <strong>milk bars</strong> (bar mleczny) για σπιτικό φαγητό με λίγα ευρώ.</>,
        guide: { href: '/destinations/warsaw', label: 'τη Βαρσοβία' },
    },
    {
        title: 'Κρακοβία, Πολωνία',
        body: (
            <>
                Η πιο τουριστική πόλη της λίστας, αλλά ακόμα πολύ φθηνή: περίπου 88 € τη μέρα ανά άτομο. Η τεράστια μεσαιωνική πλατεία, το κάστρο Wawel και η εβραϊκή συνοικία <strong>Kazimierz</strong> χωράνε άνετα σε ένα τριήμερο.
            </>
        ),
        dontMiss: <>τις μονοήμερες στο <strong>Άουσβιτς</strong> και στο <strong>αλατωρυχείο Wieliczka</strong>, και τα <strong>zapiekanka</strong> στην πλατεία Nowy στο Kazimierz.</>,
        guide: { href: '/destinations/krakow', label: 'την Κρακοβία' },
    },
];

const faq = [
    {
        q: 'Ποια είναι η πιο φθηνή πόλη της Ευρώπης για city break;',
        a: 'Στην έρευνα της Post Office (2026), πρώτο βγήκε το Σαράγεβο, που όμως δεν έχει απευθείας πτήσεις από την Αθήνα. Από τις πόλεις με απευθείας πτήση, φθηνότερα είναι το Βουκουρέστι (περίπου 299 € για διήμερο δύο ατόμων χωρίς αεροπορικά) και τα Τίρανα, που βγήκαν πρώτα στην έρευνα της Thomas Cook με περίπου 59 € τη μέρα ανά άτομο.',
    },
    {
        q: 'Πόσα χρήματα χρειάζομαι για τριήμερο σε φθηνή ευρωπαϊκή πόλη;',
        a: 'Στις πόλεις της λίστας, υπολογίστε περίπου 60–90 € τη μέρα ανά άτομο για ξενοδοχείο 3*, φαγητό, μετακινήσεις και αξιοθέατα, συν το αεροπορικό.',
    },
    {
        q: 'Ποιες φθηνές πόλεις έχουν ευρώ;',
        a: 'Από τη λίστα μας, μόνο το Βίλνιους.',
    },
    {
        q: 'Χρειάζομαι διαβατήριο για Τίρανα, Βελιγράδι, Κισινάου ή Γεωργία;',
        a: 'Για Τίρανα και Βελιγράδι, οι Έλληνες πολίτες μπαίνουν συνήθως με αστυνομική ταυτότητα νέου τύπου. Για Μολδαβία και Γεωργία, ελέγξτε αν σας αρκεί η ταυτότητα ή χρειάζεστε διαβατήριο. Σε κάθε περίπτωση, δείτε το Υπουργείο Εξωτερικών πριν ταξιδέψετε, γιατί οι κανόνες μπορεί να αλλάξουν.',
    },
];

const sources = [
    { label: 'Post Office, City Costs Barometer 2026', href: 'https://www.postoffice.co.uk/travel-money/guides/city-costs-barometer' },
    { label: "Euronews, Revealed: Europe's cheapest and most expensive city breaks for 2026", href: 'https://www.euronews.com/travel/2026/09/15/revealed-europes-cheapest-and-most-expensive-city-breaks-for-2026' },
    { label: "Frommer's, The European cities you can visit for $135 a day or less in 2026", href: 'https://www.frommers.com/tips/money-and-currency/the-european-cities-you-can-visit-for-135-a-day-or-less-in-2026/' },
    { label: 'Weather2Travel, Cheapest cities in Europe to visit in 2026/2027', href: 'https://www.weather2travel.com/holidays/cheapest-cities-in-europe/' },
    { label: "FOODbible, Tbilisi named Europe's most affordable city (Bounce)", href: 'https://www.foodbible.com/news/drinks/european-city-most-affordable-tblisi-395786-20250717' },
];

const h2 = 'text-2xl font-bold text-[#2E2E2F] mb-4';
const p = 'text-[#2E2E2F] mb-4 text-justify';
const link = 'text-blue-600 underline';

function CheapCityBreaks() {
    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Αρχική', item: 'https://travelmpomps.gr/' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://travelmpomps.gr/blog' },
            { '@type': 'ListItem', position: 3, name: 'Οι πιο φθηνές πόλεις για city break το 2027', item: PAGE_URL },
        ],
    };

    const articleJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Οι πιο φθηνές πόλεις της Ευρώπης για city break το 2027',
        description: '8 ευρωπαϊκές πόλεις για φθηνό city break το 2027, με πραγματικές τιμές από τις πιο πρόσφατες έρευνες κόστους. Πόσο κοστίζει ένα τριήμερο και τι να δείτε.',
        image: `https://travelmpomps.gr${HERO_IMAGE}`,
        datePublished: '2026-11-23',
        dateModified: '2026-11-23',
        inLanguage: 'el',
        mainEntityOfPage: PAGE_URL,
        author: { '@type': 'Organization', name: 'Travelmpomps', url: 'https://travelmpomps.gr' },
        publisher: {
            '@type': 'Organization',
            name: 'Travelmpomps',
            logo: { '@type': 'ImageObject', url: 'https://travelmpomps.gr/travelmpomps.png' },
        },
    };

    const faqJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
    };

    return (
        <div className="min-h-screen bg-[#F8F6FE]">
            <Script
                id="json-ld-breadcrumb-city-break-2027"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <Script
                id="json-ld-article-city-break-2027"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
            />
            <Script
                id="json-ld-faq-city-break-2027"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />

            {/* Hero */}
            <div className="relative w-full h-[50vh] md:h-[65vh]">
                <Image
                    src={HERO_IMAGE}
                    alt="Φθηνές ευρωπαϊκές πόλεις για city break"
                    fill
                    priority
                    className="object-cover"
                    sizes="100vw"
                />
                <SiteNavbar variant="transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/60 flex items-center justify-center text-center px-4">
                    <h1 className="text-white text-3xl md:text-5xl font-bold max-w-3xl">
                        Οι Πιο Φθηνές Πόλεις της Ευρώπης για City Break το 2027
                    </h1>
                </div>
            </div>

            {/* Content */}
            <div className="pt-12 container mx-auto px-8 md:px-20 lg:px-60">
                <p className={p}>
                    Με τα λεφτά που θα δίνατε για δύο νύχτες ξενοδοχείο στο Άμστερνταμ, μπορείτε να κάνετε ολόκληρο το τριήμερο σε μια άλλη ευρωπαϊκή πρωτεύουσα, μαζί με φαγητό, δραστηριότητες και μετακινήσεις. Η τελευταία έρευνα της Post Office βρήκε ότι ένα διήμερο για δύο άτομα κοστίζει <strong>περίπου 299 €</strong> στο Βουκουρέστι και <strong>πάνω από 700 €</strong> στο Άμστερνταμ.
                </p>
                <p className={p}>
                    Διαλέξαμε μόνο πόλεις με <strong>απευθείας πτήσεις από την Ελλάδα</strong>, γιατί ένα φθηνό ξενοδοχείο δεν σας σώζει αν το εισιτήριο κοστίζει διπλάσιο με ανταπόκριση.
                </p>
                <div className="my-6 rounded-xl bg-white border-l-4 border-[#F76808] shadow-sm p-5 text-[#2E2E2F]">
                    <strong>Με λίγα λόγια:</strong> οι πιο φθηνές πόλεις για city break το 2027 είναι τα <strong>Τίρανα</strong>, το <strong>Βελιγράδι</strong>, το <strong>Βουκουρέστι</strong>, το <strong>Κισινάου</strong>, το <strong>Κουτάισι</strong>, το <strong>Βίλνιους</strong> και η <strong>Πολωνία</strong> (Βαρσοβία, Κρακοβία). Στις περισσότερες, ένα τριήμερο με ξενοδοχείο, φαγητό και αξιοθέατα κοστίζει κάτω από 100 € τη μέρα ανά άτομο, και το αεροπορικό πέφτει συχνά στα 100–200 € το άτομο.
                </div>
                <p className="text-sm text-[#2E2E2F]/70 mb-4">
                    Τελευταία ενημέρωση: {LAST_UPDATED}. Τα στοιχεία για το 2027 θα βγουν τον Μάιο του 2027 και τότε θα ενημερώσουμε το άρθρο.
                </p>

                <TableOfContents items={tocItems} title="Περιεχόμενα Άρθρου" />

                {/* Πίνακας */}
                <div id="pinakas" className="mt-8 scroll-mt-24">
                    <h2 className={h2}>Οι 8 πόλεις με μια ματιά</h2>
                    <ResponsiveTable columns={columns} rows={overview} />
                    <div className="mt-4 space-y-1 text-sm text-[#2E2E2F]/80">
                        <p>* Post Office City Costs Barometer 2026: 2 νύχτες σε ξενοδοχείο 3*, δείπνο με κρασί, ποτά, μετακινήσεις, μεταφορά από/προς αεροδρόμιο και αξιοθέατα, χωρίς αεροπορικά.</p>
                        <p>** Thomas Cook Tourism 2026: κόστος ανά άτομο ανά μέρα, με ξενοδοχείο 3*, φαγητό, μετακινήσεις και αξιοθέατα.</p>
                        <p>*** Το Κουτάισι και το Κισινάου δεν έχουν μετρηθεί στις έρευνες της Post Office και της Thomas Cook. Η Bounce (2025) ανέδειξε την Τιφλίδα, όχι το Κουτάισι, ως την πιο οικονομική πόλη ανάμεσα σε 70 ευρωπαϊκές, με περίπου 158 € για ξενοδοχείο Σαββατοκύριακου.</p>
                    </div>
                    <p className="text-[#2E2E2F] mt-4 mb-4 text-justify">
                        Για σύγκριση: το ίδιο διήμερο κοστίζει περίπου <strong>670 €</strong> στη Μαδρίτη και πάνω από <strong>850 €</strong> στο Όσλο.
                    </p>
                </div>

                {/* Πόλεις */}
                <div id="poleis" className="mt-8 pt-10 border-t border-gray-200 scroll-mt-24">
                    <h2 className={h2}>Οι πόλεις μία-μία</h2>
                    {cities.map((city, index) => (
                        <React.Fragment key={city.title}>
                            <h3 className="text-xl font-bold text-[#2E2E2F] mt-8 mb-2">
                                {index + 1}. {city.title}
                            </h3>
                            <p className={p}>{city.body}</p>
                            <p className={p}>
                                <strong>Μην χάσετε:</strong> {city.dontMiss}
                                {city.guide && (
                                    <>
                                        {' '}Δείτε τα πάντα στον{' '}
                                        <Link href={city.guide.href} className={link}>οδηγό μας για {city.guide.label}</Link>.
                                    </>
                                )}
                            </p>
                            {index === 2 && (
                                <PhotoPair
                                    left={{ src: '/blog_images/city-break-2027-2.jpg', alt: 'Η πλατεία Σκεντέρμπεη στα Τίρανα' }}
                                    right={{ src: '/blog_images/city-break-2027-3.jpg', alt: 'Το φρούριο Kalemegdan στο Βελιγράδι' }}
                                />
                            )}
                            {index === 4 && (
                                <PhotoPair
                                    left={{ src: '/blog_images/city-break-2027-4.jpg', alt: 'Οι υπόγειες κάβες Cricova στη Μολδαβία' }}
                                    right={{ src: '/blog_images/city-break-2027-5.jpg', alt: 'Το μοναστήρι Gelati κοντά στο Κουτάισι' }}
                                />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* Κόστος */}
                <div id="kostos" className="mt-8 pt-10 border-t border-gray-200 scroll-mt-24">
                    <h2 className={h2}>Πώς να κρατήσετε χαμηλά το κόστος</h2>
                    <ul className="list-disc pl-6 space-y-3 text-[#2E2E2F]">
                        <li>
                            <strong>Το αεροπορικό είναι το μεγαλύτερο έξοδο.</strong> Στις πόλεις αυτές, το εισιτήριο συχνά κοστίζει περισσότερο από όλο το υπόλοιπο ταξίδι. Δείτε το άρθρο μας για{' '}
                            <Link href="/blog/aposkeues-fthinotero-eisitirio" className={link}>τις αποσκευές και το πιο φθηνό εισιτήριο</Link> πριν κλείσετε.
                        </li>
                        <li><strong>Ταξιδέψτε εκτός σεζόν.</strong> Μάρτιος, Απρίλιος, Οκτώβριος και Νοέμβριος έχουν τις χαμηλότερες τιμές σε ξενοδοχεία.</li>
                        <li><strong>Πληρώστε με Revolut.</strong> Ανοίξτε δωρεάν λογαριασμό πριν φύγετε. Οι ελληνικές τράπεζες χρεώνουν προμήθεια σε κάθε αγορά σε ξένο νόμισμα, ενώ με τη Revolut πληρώνετε σε λέι, ζλότι ή λάρι με πολύ καλύτερη ισοτιμία. Ένα tip: αλλάξτε τα χρήματα μέσα στην εβδομάδα, γιατί τα Σαββατοκύριακα η ισοτιμία έχει μικρή επιβάρυνση.</li>
                        <li><strong>Φάτε εκεί που τρώνε οι ντόπιοι.</strong> Ένα ćevapi στο Βελιγράδι ή ένα milk bar στη Βαρσοβία κοστίζουν ένα κλάσμα από τα εστιατόρια της κεντρικής πλατείας.</li>
                    </ul>
                </div>

                {/* Γνώμη */}
                <div id="gnomi" className="mt-8 pt-10 border-t border-gray-200 scroll-mt-24">
                    <h2 className={h2}>Η δική μας γνώμη</h2>
                    <div className="rounded-xl bg-white border-l-4 border-[#F76808] shadow-sm p-5 text-[#2E2E2F] font-semibold space-y-3">
                        <p>Αν πρέπει να διαλέξουμε μία, θα σας προτείναμε το Βουκουρέστι. Είναι μόλις μιάμιση ώρα πτήση από την Αθήνα, η πόλη γυρίζεται άνετα σε 2 μέρες και έχει μια από τις πιο ωραίες εμπειρίες της λίστας: τα θερμά λουτρά Therme, λίγο έξω από την πόλη.</p>
                        <p>Η Πολωνία είναι πάντα μια σίγουρη επιλογή. Είτε στη Βαρσοβία είτε στην Κρακοβία, θα φάτε πολύ καλά και οικονομικά.</p>
                        <p>Τέλος, το Βελιγράδι: τα αεροπορικά είναι λίγο πιο ακριβά, γιατί δεν πετάνε εκεί οι low cost εταιρείες, αλλά για τριήμερο είναι εξαιρετική επιλογή.</p>
                    </div>
                </div>

                {/* FAQ */}
                <div id="faq" className="mt-8 pt-10 border-t border-gray-200 scroll-mt-24">
                    <h2 className={h2}>Συχνές ερωτήσεις</h2>
                    <div className="space-y-6">
                        {faq.map((item) => (
                            <div key={item.q}>
                                <h3 className="text-lg font-bold text-[#2E2E2F] mb-1">{item.q}</h3>
                                <p className="text-[#2E2E2F] text-justify">{item.a}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-[#2E2E2F] mt-4 text-sm">
                        Επίσημες πληροφορίες για ταξίδια: <a href="https://www.mfa.gr/" target="_blank" rel="noopener noreferrer" className={link}>Υπουργείο Εξωτερικών</a>.
                    </p>
                </div>

                {/* Οργανώστε */}
                <div className="mt-8 pt-10 border-t border-gray-200">
                    <h2 className={h2}>Οργανώστε όλο το ταξίδι</h2>
                    <ul className="list-disc pl-6 space-y-2 text-[#2E2E2F]">
                        <li><Link href="/destinations/warsaw" className={link}>Ο οδηγός μας για τη Βαρσοβία</Link></li>
                        <li><Link href="/destinations/krakow" className={link}>Ο οδηγός μας για την Κρακοβία</Link></li>
                        <li><Link href="/destinations/budapest" className={link}>Ο οδηγός μας για τη Βουδαπέστη</Link></li>
                        <li><Link href="/blog/fthines-poleis-xristougenna-evropi" className={link}>7 φθηνές πόλεις για Χριστούγεννα στην Ευρώπη</Link></li>
                        <li><Link href="/blog/aposkeues-fthinotero-eisitirio" className={link}>Αποσκευές και φθηνότερο εισιτήριο: Aegean, Sky Express, Wizz Air</Link></li>
                    </ul>
                </div>

                {/* Πηγές */}
                <div className="mt-8 pt-10 border-t border-gray-200 mb-8">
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
            </div>

            <div className="pt-10">
                <PageFooter />
            </div>
        </div>
    )
}

export default CheapCityBreaks
