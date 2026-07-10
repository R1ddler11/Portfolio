import SectionHeading from './SectionHeading';

const projects = [
    {
        title: 'Survival Lobby System',
        description:
            'A game lobby flow concept with room selection, player state, and server-authoritative structure.',
        techStack: ['Roblox Studio', 'Luau', 'UI Systems'],
    },
    {
        title: 'Learning Dashboard',
        description:
            'A clean student dashboard layout with progress cards, quiz flow, and profile customization.',
        techStack: ['React', 'Tailwind CSS', 'Local Storage'],
    },
    {
        title: 'Portfolio Starter',
        description:
            'A Laravel and React portfolio foundation built for quick iteration and future component upgrades.',
        techStack: ['Laravel', 'Inertia', 'React'],
    },
];

export default function ProjectsSection() {
    return (
        // My Projects section
        <section
            className="border-b border-gray-200 bg-gray-50 px-5 py-20 sm:px-8"
            id="projects"
        >
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    description="A small set of project cards for now. Replace these with real work, case studies, or links when the content is ready."
                    eyebrow="My Projects"
                    title="Selected work and experiments."
                />

                <div className="grid gap-5 md:grid-cols-3">
                    {projects.map((project) => (
                        <article
                            className="flex min-h-80 flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                            key={project.title}
                        >
                            <div className="mb-8 h-36 rounded-xl border border-gray-200 bg-[radial-gradient(circle_at_top_left,#111827_0,transparent_28%),linear-gradient(135deg,#f9fafb,#e5e7eb)]" />
                            <h3 className="text-xl font-semibold text-black">
                                {project.title}
                            </h3>
                            <p className="mt-3 flex-1 text-sm leading-6 text-gray-600">
                                {project.description}
                            </p>
                            <div className="mt-5 flex flex-wrap gap-2">
                                {project.techStack.map((tech) => (
                                    <span
                                        className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600"
                                        key={tech}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-6 flex gap-4 text-sm font-semibold">
                                <a
                                    className="text-black hover:text-gray-600"
                                    href="#"
                                >
                                    View
                                </a>
                                <a
                                    className="text-gray-500 hover:text-black"
                                    href="#"
                                >
                                    Source
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
