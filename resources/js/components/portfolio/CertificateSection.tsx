import SectionHeading from './SectionHeading';

const certificates = [
    {
        name: 'Web Development Fundamentals',
        issuer: 'Online Academy',
        year: '2025',
    },
    {
        name: 'Game Development Basics',
        issuer: 'Creative Learning Lab',
        year: '2025',
    },
    {
        name: 'React Interface Design',
        issuer: 'Developer Program',
        year: '2026',
    },
];

export default function CertificateSection() {
    return (
        // Certificate section
        <section
            className="border-b border-gray-200 bg-white px-5 py-20 sm:px-8"
            id="certificate"
        >
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    description="Replace these placeholders with real certificates, issuers, years, and document links."
                    eyebrow="Certificate"
                    title="Learning milestones and proof of practice."
                />

                <div className="grid gap-5 md:grid-cols-3">
                    {certificates.map((certificate) => (
                        <article
                            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                            key={certificate.name}
                        >
                            <div className="mb-6 h-32 rounded-xl border border-gray-200 bg-gray-50" />
                            <h3 className="text-lg font-semibold text-black">
                                {certificate.name}
                            </h3>
                            <p className="mt-3 text-sm text-gray-600">
                                {certificate.issuer} / {certificate.year}
                            </p>
                            <a
                                className="mt-6 inline-flex rounded-full bg-black px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-gray-800"
                                href="#"
                            >
                                View Certificate
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
