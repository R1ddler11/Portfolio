import { ChevronDown } from 'lucide-react';
import { Accordion } from 'radix-ui';

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';

import BlurText from './BlurText';

export default function Certificates({ certificates }) {
    return (
        // Certificate - Proof of Growth
        <section
            className="border-b border-neutral-200 bg-white px-5 py-24 md:px-8"
            id="certificates"
        >
            <div className="mx-auto max-w-7xl">
                <div className="max-w-3xl">
                    <p className="text-xs font-semibold tracking-[0.3em] text-neutral-500 uppercase">
                        Certificate
                    </p>
                    <h2 className="mt-4 text-4xl font-semibold tracking-tight text-black md:text-5xl">
                        Proof of Growth
                    </h2>
                    <div className="mt-5">
                        <BlurText
                            animateBy="words"
                            className="text-base leading-8 text-neutral-700 md:text-lg"
                            delay={120}
                            direction="top"
                            text="Certificates are not the end goal, but they mark the steps I’ve taken to learn, practice, and grow."
                        />
                    </div>
                </div>

                <Accordion.Root
                    className="mt-12 grid gap-5 md:grid-cols-2"
                    collapsible
                    type="single"
                >
                    {certificates.map((certificate) => {
                        const viewUrl = getCertificateImageUrl(certificate);
                        const hasViewUrl = viewUrl !== '#';

                        return (
                            <Accordion.Item
                                className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm"
                                key={certificate.name}
                                value={certificate.name}
                            >
                                <div className="mb-6 h-32 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50">
                                    {certificate.image ? (
                                        <img
                                            alt={certificate.name}
                                            className="h-full w-full object-cover"
                                            src={certificate.image}
                                        />
                                    ) : null}
                                </div>
                                <Accordion.Header>
                                    <Accordion.Trigger className="group flex w-full items-start justify-between gap-4 text-left">
                                        <span>
                                            <span className="block text-lg font-semibold text-black">
                                                {certificate.name}
                                            </span>
                                            <span className="mt-2 block text-sm text-neutral-600">
                                                {certificate.issuer} /{' '}
                                                {certificate.year}
                                            </span>
                                        </span>
                                        <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-neutral-500 transition-transform group-data-[state=open]:rotate-180" />
                                    </Accordion.Trigger>
                                </Accordion.Header>
                                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0">
                                    <p className="mt-5 text-sm leading-6 text-neutral-600">
                                        {certificate.description}
                                    </p>
                                    {hasViewUrl ? (
                                        <Dialog>
                                            <DialogTrigger className="mt-5 inline-flex rounded-full bg-black px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-neutral-800">
                                                View Certificate
                                            </DialogTrigger>
                                            <DialogContent className="max-h-[96vh] w-[96vw] max-w-[96vw] overflow-hidden rounded-3xl bg-white p-3 sm:w-[96vw] sm:max-w-[96vw] md:p-5 lg:w-[92vw] lg:max-w-[92vw]">
                                                <DialogHeader>
                                                    <DialogTitle className="text-xl font-semibold text-black md:text-2xl">
                                                        {certificate.name}
                                                    </DialogTitle>
                                                    <DialogDescription className="text-sm text-neutral-600">
                                                        {certificate.issuer} /{' '}
                                                        {certificate.year}
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <div className="mt-2 max-h-[84vh] overflow-auto rounded-2xl border border-neutral-200 bg-neutral-50">
                                                    <img
                                                        alt={certificate.name}
                                                        className="mx-auto h-auto max-h-[84vh] w-auto max-w-full object-contain"
                                                        src={viewUrl}
                                                    />
                                                </div>
                                            </DialogContent>
                                        </Dialog>
                                    ) : (
                                        <button
                                            aria-disabled="true"
                                            className="pointer-events-none mt-5 inline-flex rounded-full bg-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-500"
                                            type="button"
                                        >
                                            View Certificate
                                        </button>
                                    )}
                                </Accordion.Content>
                            </Accordion.Item>
                        );
                    })}
                </Accordion.Root>
            </div>
        </section>
    );
}

function getCertificateImageUrl(certificate) {
    return hasUsableUrl(certificate.image) ? certificate.image : '#';
}

function hasUsableUrl(url) {
    return Boolean(url && String(url).trim() && String(url).trim() !== '#');
}
