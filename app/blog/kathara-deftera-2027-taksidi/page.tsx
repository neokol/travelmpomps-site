import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { Metadata } from 'next';
import { FaTable, FaMapMarkedAlt, FaCalendarAlt, FaPlaneDeparture, FaQuestionCircle } from 'react-icons/fa';
import SiteNavbar from '@/app/components/SiteNavbar';
import { PageFooter } from '@/app/components/Footer';
import { TableOfContents } from '@/app/components/TableOfContents';
import { ResponsiveTable } from '@/app/components/ResponsiveTable';

const PAGE_URL = 'https://travelmpomps.gr/blog/kathara-deftera-2027-taksidi';
const HERO_IMAGE = '/blog_images/kathara-deftera-1.jpg';
const LAST_UPDATED = '14 Δεκεμβρίου 2026';
const DESCRIPTION = 'Τριήμερο Καθαράς Δευτέρας 2027 (13–15 Μαρτίου) στο εξωτερικό: 7 πόλεις της Ευρώπης για κάθε στυλ και budget, από τις Fallas της Βαλένθια μέχρι φθηνά city breaks.';

export const metadata: Metadata = {
    title: "Πού να Πάτε το Τριήμερο της Καθαράς Δευτέρας 2027",
    description: DESCRIPTION,
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        title: 'Πού να Πάτε το Τριήμερο της Καθαράς Δευτέρας 2027',
        description: 'Βαλένθια, Ρώμη, Βουδαπέστη, Βιέννη, Κρακοβία, Βουκουρέστι και Τίρανα: 7 ιδέες για το τριήμερο 13–15 Μαρτίου.',
        url: PAGE_URL,
        siteName: 'Travelmpomps',
        locale: 'el_GR',
        type: 'article',
        images: [
            {
                url: HERO_IMAGE,
                width: 1200,
                height: 630,
                alt: 'Τριήμερο Καθαράς Δευτέρας 2027 στην Ευρώπη',
            },
        ],
    },
}

const tocItems = [
    { icon: <FaTable className="w-5 h-5" />, label: 'Οι 7 προτάσεις με μια ματιά', targetId: 'pinakas' },
    { icon: <FaMapMarkedAlt className="w-5 h-5" />, label: 'Οι προορισμοί έναν-έναν', targetId: 'proorismoi' },
    { icon: <FaCalendarAlt className="w-5 h-5" />, label: 'Bonus: δεύτερο τετραήμερο τον Μάρτιο', targetId: 'tetraimero' },
    { icon: <FaPlaneDeparture className="w-5 h-5" />, label: 'Φθηνά εισιτήρια για το τριήμερο', targetId: 'eisitiria' },
    { icon: <FaQuestionCircle className="w-5 h-5" />, label: 'Συχνές ερωτήσεις', targetId: 'faq' },
];

const columns = [
    { key: 'city', label: 'Πόλη' },
    { key: 'best', label: 'Ιδανική για' },
    { key: 'weather', label: 'Καιρός μέσα Μαρτίου' },
    { key: 'flights', label: 'Πτήσεις από Αθήνα*' },
];

const overview = [
    { city: 'Βαλένθια', best: 'Fallas, πυροτεχνήματα, paella', weather: 'Ήπιος, ανοιξιάτικος', flights: 'Με ανταπόκριση (π.χ. μέσω Μαδρίτης), 300–400 €' },
    { city: 'Ρώμη', best: 'Κλασικό city break', weather: 'Ήπιος', flights: '200–300 €' },
    { city: 'Βουδαπέστη', best: 'Λουτρά, εθνική γιορτή 15/3', weather: 'Δροσερός', flights: '100–150 €' },
    { city: 'Βιέννη', best: 'Μουσεία, καφέ, συναυλίες', weather: 'Δροσερός', flights: '150–250 €' },
    { city: 'Κρακοβία', best: 'Παλιά πόλη, οικονομικό φαγητό', weather: 'Κρύος', flights: '100–150 €' },
    { city: 'Βουκουρέστι', best: 'Οικονομικό τριήμερο, Therme', weather: 'Δροσερός', flights: 'Από περίπου 150 €' },
    { city: 'Τίρανα', best: 'Οικονομικό, κοντινό', weather: 'Ήπιος', flights: '100–150 €' },
];

const link = 'text-blue-600 underline';
const h2 = 'text-2xl font-bold text-[#2E2E2F] mb-4';
const p = 'text-[#2E2E2F] mb-4 text-justify';

const destinations: { title: string; content: React.ReactNode }[] = [
    {
        title: 'Βαλένθια: για τις Fallas',
        content: (
            <>
                <p className={p}>
                    Αν θέλετε ένα τριήμερο που δεν μοιάζει με κανένα άλλο, αυτό είναι. Οι <strong>Fallas</strong> είναι η μεγαλύτερη γιορτή της Βαλένθια, με τεράστια γλυπτά από ξύλο και χαρτί σε κάθε γειτονιά, πυροτεχνήματα κάθε μέρα και μια πόλη που γιορτάζει ασταμάτητα. Το 2027 οι Fallas διαρκούν από τις 28 Φεβρουαρίου έως τις 19 Μαρτίου, με την κορύφωση από τις 15 έως τις 19 Μαρτίου. Δηλαδή το τριήμερό μας πέφτει ακριβώς στην αρχή της μεγάλης εβδομάδας.
                </p>
                <p className={p}>Τι θα προλάβετε:</p>
                <ul className="list-disc pl-6 mb-4 space-y-3 text-[#2E2E2F]">
                    <li><strong>Mascletà:</strong> κάθε μέρα στις 14:00 στην Plaza del Ayuntamiento. Δεν είναι πυροτεχνήματα για να τα βλέπετε, είναι για να τα ακούτε: λίγα λεπτά εκκωφαντικός, ρυθμικός θόρυβος που νιώθετε στο στήθος σας.</li>
                    <li><strong>Βραδινά πυροτεχνήματα:</strong> το Σάββατο 13 και την Κυριακή 14 Μαρτίου, γύρω στα μεσάνυχτα.</li>
                    <li><strong>Plantà:</strong> τα παιδικά γλυπτά πρέπει να είναι στημένα το πρωί της Δευτέρας 15/3 και τα μεγάλα το πρωί της Τρίτης 16/3.</li>
                    <li><strong>Exposició del Ninot:</strong> η έκθεση με τα καλύτερα κομμάτια των γλυπτών, στο Museu de les Ciències. Κλείνει το απόγευμα της 15ης Μαρτίου, το παιδικό της τμήμα από την Κυριακή 14.</li>
                </ul>
                <p className={p}>
                    Το μόνο κακό: λείπει η <strong>Cremà</strong>, το κάψιμο όλων των γλυπτών στις 19 Μαρτίου. Για να τη δείτε, χρειάζεστε άδεια μέχρι την Παρασκευή. Αν θέλετε να δείτε απλώς τα μεγάλα γλυπτά στημένα, κλείστε επιστροφή την Τρίτη.
                </p>
                <p className={p}>
                    <strong>Προσοχή:</strong> τα ξενοδοχεία ανεβαίνουν πολύ αυτές τις μέρες. Κλείστε όσο το δυνατόν νωρίτερα.
                </p>
            </>
        ),
    },
    {
        title: 'Ρώμη: για κλασικό city break',
        content: (
            <>
                <p className={p}>
                    Η Ρώμη στα μέσα Μαρτίου είναι ιδανική. Ο καιρός είναι ήπιος για περπάτημα και ο κόσμος λιγότερος από ό,τι την άνοιξη. Το 2027 το Καθολικό Πάσχα είναι στις 28 Μαρτίου, οπότε το τριήμερό μας πέφτει δύο εβδομάδες πριν, πριν ξεκινήσει ο πολύς κόσμος της Μεγάλης Εβδομάδας.
                </p>
                <p className={p}>
                    Σε τρεις μέρες προλαβαίνετε το Κολοσσαίο και τη Ρωμαϊκή Αγορά, το Βατικανό και ένα βράδυ στο Trastevere. Κλείστε από πριν τα εισιτήρια για το Κολοσσαίο και τα Μουσεία του Βατικανού.
                </p>
                <p className={p}>
                    Δείτε το πρόγραμμα ημέρα-ημέρα στον <Link href="/destinations/rome" className={link}>οδηγό μας για τη Ρώμη</Link>.
                </p>
            </>
        ),
    },
    {
        title: 'Βουδαπέστη: για λουτρά και εθνική γιορτή',
        content: (
            <>
                <p className={p}>
                    Η Καθαρά Δευτέρα του 2027 συμπίπτει με την <strong>15η Μαρτίου</strong>, την εθνική γιορτή της Ουγγαρίας, που τιμά την επανάσταση του 1848. Η πόλη γεμίζει σημαίες και γίνονται εκδηλώσεις στο κέντρο, κυρίως γύρω από το Εθνικό Μουσείο. Κάποια μαγαζιά μπορεί να είναι κλειστά τη Δευτέρα, οπότε κάντε τα ψώνια το Σάββατο.
                </p>
                <p className={p}>
                    Με τον καιρό ακόμα δροσερό, τα εξωτερικά θερμά λουτρά <strong>Széchenyi</strong> είναι η καλύτερη εμπειρία του τριημέρου. Γίνονται σταδιακά εργασίες ανακαίνισης, οπότε δείτε πριν πάτε ποιες πισίνες είναι ανοιχτές. Κλείστε και μια βραδινή κρουαζιέρα στον Δούναβη.
                </p>
                <p className={p}>
                    Δείτε τα πάντα στον <Link href="/destinations/budapest" className={link}>οδηγό μας για τη Βουδαπέστη</Link>.
                </p>
            </>
        ),
    },
    {
        title: 'Βιέννη: για μουσεία, καφέ και μουσική',
        content: (
            <>
                <p className={p}>
                    Αν ο καιρός δεν σας πειράζει, η Βιέννη είναι από τις πόλεις που απολαμβάνετε το ίδιο και με κρύο. Μουσεία, παλάτια, τα παραδοσιακά καφέ με τη Sachertorte και μια συναυλία ή όπερα το βράδυ. Η Κρατική Όπερα πουλάει και εισιτήρια ορθίων σε πολύ χαμηλές τιμές.
                </p>
                <p className={p}>
                    Αν έχετε χρόνο, προσθέστε μια <Link href="/blog/monoimeri-bratislava-apo-vienni" className={link}>μονοήμερη στη Μπρατισλάβα</Link>, μόλις μία ώρα μακριά.
                </p>
                <p className={p}>
                    Δείτε περισσότερα στον <Link href="/destinations/vienna" className={link}>οδηγό μας για τη Βιέννη</Link>.
                </p>
            </>
        ),
    },
    {
        title: 'Κρακοβία: για παλιά πόλη και οικονομικό φαγητό',
        content: (
            <>
                <p className={p}>
                    Από τις πιο οικονομικές επιλογές με απευθείας πτήσεις και πολλές επιλογές σε τιμές. Η μεσαιωνική πλατεία, το κάστρο Wawel και η εβραϊκή συνοικία Kazimierz χωράνε άνετα σε τρεις μέρες. Αν θέλετε, κάντε και μία μονοήμερη στο Άουσβιτς ή στο αλατωρυχείο Wieliczka.
                </p>
                <p className={p}>Θα κάνει κρύο, οπότε πάρτε ζεστά ρούχα.</p>
                <p className={p}>
                    Δείτε τα πάντα στον <Link href="/destinations/krakow" className={link}>οδηγό μας για την Κρακοβία</Link>.
                </p>
            </>
        ),
    },
    {
        title: 'Βουκουρέστι: για φθηνό τριήμερο',
        content: (
            <>
                <p className={p}>
                    Μιάμιση ώρα πτήση, εισιτήρια από περίπου 150 € το άτομο, και από τις πιο φθηνές πρωτεύουσες της Ευρώπης για διαμονή και φαγητό. Τον Μάρτιο, με τον καιρό ακόμα δροσερό, τα θερμά λουτρά <strong>Therme</strong>, λίγο έξω από την πόλη, είναι τέλεια επιλογή για τη μία μέρα.
                </p>
                <p className={p}>
                    Δείτε τα πάντα στον <Link href="/destinations/bucharest" className={link}>οδηγό μας για το Βουκουρέστι</Link>.
                </p>
            </>
        ),
    },
    {
        title: 'Τίρανα: για το πιο φθηνό και κοντινό',
        content: (
            <>
                <p className={p}>
                    Τα Τίρανα είναι η πιο οικονομική επιλογή της λίστας. Με Wizz Air ή Aegean βρίσκετε εισιτήρια 100–150 € το άτομο, ενώ τα ξενοδοχεία και το φαγητό είναι από τα πιο φθηνά της Ευρώπης. Ο καιρός τον Μάρτιο είναι ήπιος, κοντά σε αυτόν της Ελλάδας.
                </p>
                <p className={p}>
                    Δείτε και τις υπόλοιπες <Link href="/blog/fthines-poleis-city-break-2027" className={link}>πιο φθηνές πόλεις για city break το 2027</Link>.
                </p>
            </>
        ),
    },
];

const faq = [
    {
        q: 'Πότε είναι η Καθαρά Δευτέρα το 2027;',
        a: 'Τη Δευτέρα 15 Μαρτίου 2027. Το τριήμερο είναι Σάββατο 13 – Δευτέρα 15 Μαρτίου.',
    },
    {
        q: 'Πού να πάω στο εξωτερικό την Καθαρά Δευτέρα με λίγα χρήματα;',
        a: 'Στα Τίρανα ή στο Βουκουρέστι. Έχουν απευθείας πτήσεις από την Αθήνα (περίπου 100–150 € το άτομο για τα Τίρανα, από περίπου 150 € για το Βουκουρέστι) και από τα πιο φθηνά ξενοδοχεία και φαγητό στην Ευρώπη.',
    },
    {
        q: 'Πού θα έχει καλό καιρό τον Μάρτιο;',
        a: 'Στη Νότια Ευρώπη: Βαλένθια, Ρώμη και Τίρανα έχουν ήπιο, ανοιξιάτικο καιρό. Βουδαπέστη, Βιέννη και Κρακοβία είναι ακόμα κρύες.',
    },
    {
        q: 'Θα δω τις Fallas αν πάω στη Βαλένθια την Καθαρά Δευτέρα;',
        a: 'Ναι, το τριήμερο πέφτει στην αρχή της μεγάλης εβδομάδας των Fallas. Θα δείτε τις mascletà, τα βραδινά πυροτεχνήματα και το στήσιμο των γλυπτών. Τα μεγάλα όμως ολοκληρώνονται το πρωί της Τρίτης 16/3 και η Cremà γίνεται στις 19 Μαρτίου.',
    },
];

const sources = [
    { label: 'Office Holidays, Clean Monday in Greece in 2027', href: 'https://www.officeholidays.com/holidays/greece/ash-monday' },
    { label: 'Valencia Bonita, Programa de las Fallas 2027', href: 'https://www.valenciabonita.es/2026/12/12/programa-fallas-2027-valencia/' },
    { label: 'Pixidia, Valencia Fallas 2027: Dates, Mascletàs, Nit del Foc, Hotels', href: 'https://pixidia.com/en/valencia-fallas-2027-schedule-mascletas-nit-del-foc-hotels/' },
    { label: 'Visit Valencia, Fallas Festival Events Calendar 2026', href: 'https://www.visitvalencia.com/en/events-valencia/fallas-festival-events-calendar-2026' },
];

function CleanMondayTrips() {
    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Αρχική', item: 'https://travelmpomps.gr/' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://travelmpomps.gr/blog' },
            { '@type': 'ListItem', position: 3, name: 'Τριήμερο Καθαράς Δευτέρας 2027', item: PAGE_URL },
        ],
    };

    const articleJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Πού να Πάτε το Τριήμερο της Καθαράς Δευτέρας 2027',
        description: DESCRIPTION,
        image: `https://travelmpomps.gr${HERO_IMAGE}`,
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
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
                id="json-ld-breadcrumb-kathara-deftera-2027"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <Script
                id="json-ld-article-kathara-deftera-2027"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
            />
            <Script
                id="json-ld-faq-kathara-deftera-2027"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />

            {/* Hero */}
            <div className="relative w-full h-[50vh] md:h-[65vh]">
                <Image
                    src={HERO_IMAGE}
                    alt="Γλυπτό των Fallas στη Βαλένθια"
                    fill
                    priority
                    className="object-cover"
                    sizes="100vw"
                />
                <SiteNavbar variant="transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/60 flex items-center justify-center text-center px-4">
                    <h1 className="text-white text-3xl md:text-5xl font-bold max-w-3xl">
                        Πού να Πάτε το Τριήμερο της Καθαράς Δευτέρας 2027
                    </h1>
                </div>
            </div>

            {/* Content */}
            <div className="pt-12 container mx-auto px-8 md:px-20 lg:px-60">
                <p className={p}>
                    Η Καθαρά Δευτέρα το 2027 πέφτει <strong>Δευτέρα 15 Μαρτίου</strong>, οπότε το τριήμερο είναι <strong>Σάββατο 13 – Δευτέρα 15 Μαρτίου</strong>. Είναι το πρώτο τριήμερο μετά τις γιορτές, και τα αεροπορικά ανεβαίνουν κάθε χρόνο όσο πλησιάζει. Αν σκέφτεστε να το περάσετε στο εξωτερικό, η ώρα να κλείσετε είναι τώρα, πριν ανέβουν ακόμα περισσότερο οι τιμές.
                </p>
                <div className="my-6 rounded-xl bg-white border-l-4 border-[#F76808] shadow-sm p-5 text-[#2E2E2F]">
                    <strong>Με λίγα λόγια:</strong> για μια μοναδική εμπειρία, θα μπορούσατε να πάτε στη <strong>Βαλένθια</strong> για τις Fallas. Μια κλασική πόλη που μπορείτε να δείτε σε μόλις 3 ημέρες είναι η <strong>Ρώμη</strong>. Για τα λουτρά και τον φωτισμένο Δούναβη μπορείτε να επισκεφτείτε τη <strong>Βουδαπέστη</strong>. Αν θέλετε κάτι πιο οικονομικό, θα μπορούσατε να πάτε στα <strong>Τίρανα</strong> ή στο <strong>Βουκουρέστι</strong>.
                </div>
                <p className="text-sm text-[#2E2E2F]/70 mb-4">
                    Τελευταία ενημέρωση: {LAST_UPDATED}.
                </p>

                <TableOfContents items={tocItems} title="Περιεχόμενα Άρθρου" />

                {/* Πίνακας */}
                <div id="pinakas" className="mt-8 scroll-mt-24">
                    <h2 className={h2}>Οι 7 προτάσεις με μια ματιά</h2>
                    <ResponsiveTable columns={columns} rows={overview} />
                    <p className="mt-4 text-sm text-[#2E2E2F]/80">
                        * Ενδεικτικές τιμές ανά άτομο. Αλλάζουν συνεχώς, οπότε ελέγξτε τις πριν κλείσετε.
                    </p>
                </div>

                {/* Προορισμοί */}
                <div id="proorismoi" className="mt-8 pt-10 border-t border-gray-200 scroll-mt-24">
                    {destinations.map((destination, index) => (
                        <React.Fragment key={destination.title}>
                            <h2 className={`${h2} ${index > 0 ? 'mt-8' : ''}`}>
                                {index + 1}. {destination.title}
                            </h2>
                            {destination.content}
                        </React.Fragment>
                    ))}
                </div>

                {/* Bonus */}
                <div id="tetraimero" className="mt-8 pt-10 border-t border-gray-200 scroll-mt-24">
                    <h2 className={h2}>Bonus: και δεύτερο τετραήμερο τον Μάρτιο</h2>
                    <p className={p}>
                        Η <strong>25η Μαρτίου 2027 πέφτει Πέμπτη</strong>. Αν πάρετε άδεια την Παρασκευή 26/3, έχετε τετραήμερο Πέμπτη με Κυριακή, μόλις 10 μέρες μετά την Καθαρά Δευτέρα. Αν δεν προλάβετε φθηνά εισιτήρια για το πρώτο τριήμερο, κοιτάξτε το δεύτερο.
                    </p>
                    <p className={p}>
                        <strong>Προσοχή:</strong> αυτό το τετραήμερο πέφτει πάνω στο Καθολικό Πάσχα (Κυριακή 28/3). Στη Ρώμη, τη Βιέννη, την Κρακοβία και τη Βουδαπέστη περιμένετε περισσότερο κόσμο, ακριβότερα ξενοδοχεία και κάποια κλειστά μαγαζιά. Το Βουκουρέστι είναι πιο ήρεμη επιλογή, αφού το Ορθόδοξο Πάσχα είναι στις 2 Μαΐου.
                    </p>
                </div>

                {/* Εισιτήρια */}
                <div id="eisitiria" className="mt-8 pt-10 border-t border-gray-200 scroll-mt-24">
                    <h2 className={h2}>Πώς να βρείτε φθηνά εισιτήρια για την Καθαρά Δευτέρα</h2>
                    <ul className="list-disc pl-6 space-y-3 text-[#2E2E2F]">
                        <li><strong>Κλείστε νωρίς.</strong> Όλη η Ελλάδα ψάχνει για τις ίδιες τρεις μέρες, και οι τιμές ανεβαίνουν όσο πλησιάζει ο Μάρτιος.</li>
                        <li><strong>Πετάξτε Παρασκευή βράδυ ή επιστρέψτε Τρίτη πρωί.</strong> Οι πτήσεις του Σαββάτου πρωί και της Δευτέρας βράδυ είναι οι πιο ακριβές.</li>
                        <li>
                            <strong>Ταξιδέψτε μόνο με χειραποσκευή.</strong> Δείτε τι επιτρέπει κάθε εταιρεία στο άρθρο μας για{' '}
                            <Link href="/blog/aposkeues-fthinotero-eisitirio" className={link}>τις αποσκευές και το πιο φθηνό εισιτήριο</Link>.
                        </li>
                    </ul>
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
                </div>

                {/* Οργανώστε */}
                <div className="mt-8 pt-10 border-t border-gray-200">
                    <h2 className={h2}>Οργανώστε όλο το ταξίδι</h2>
                    <ul className="list-disc pl-6 space-y-2 text-[#2E2E2F]">
                        <li><Link href="/destinations/rome" className={link}>Ο οδηγός μας για τη Ρώμη</Link></li>
                        <li><Link href="/destinations/budapest" className={link}>Ο οδηγός μας για τη Βουδαπέστη</Link></li>
                        <li><Link href="/destinations/vienna" className={link}>Ο οδηγός μας για τη Βιέννη</Link></li>
                        <li><Link href="/destinations/krakow" className={link}>Ο οδηγός μας για την Κρακοβία</Link></li>
                        <li><Link href="/destinations/bucharest" className={link}>Ο οδηγός μας για το Βουκουρέστι</Link></li>
                        <li><Link href="/blog/fthines-poleis-city-break-2027" className={link}>Οι πιο φθηνές πόλεις της Ευρώπης για city break το 2027</Link></li>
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

export default CleanMondayTrips
