import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip';

import BlurText from './BlurText';

export default function Projects({ projects }) {
    return (
        // My Projects - Things I've Built
        <section
            className="border-b border-neutral-200 bg-neutral-50 px-5 py-24 md:px-8"
            id="projects"
        >
            <div className="mx-auto max-w-7xl">
                <div className="max-w-3xl">
                    <p className="text-xs font-semibold tracking-[0.3em] text-neutral-500 uppercase">
                        My Projects
                    </p>
                    <h2 className="mt-4 text-4xl font-semibold tracking-tight text-black md:text-5xl">
                        Things I’ve Built
                    </h2>
                    <div className="mt-5">
                        <BlurText
                            animateBy="words"
                            className="text-base leading-8 text-neutral-700 md:text-lg"
                            delay={120}
                            direction="top"
                            text="Every project is a small checkpoint in my learning journey. Some are experiments, some are games, some are web experiences — but each one helped me understand design, logic, and interaction better."
                        />
                    </div>
                </div>

                <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {projects.map((project) => (
                        <Dialog key={project.title}>
                            <article className="flex min-h-[29rem] flex-col rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
                                <div className="mb-6 h-40 overflow-hidden rounded-2xl border border-neutral-200 bg-[radial-gradient(circle_at_top_left,#111_0,transparent_26%),linear-gradient(135deg,#fff,#e5e5e5)]">
                                    {project.image ? (
                                        <img
                                            alt={project.title}
                                            className="h-full w-full object-cover"
                                            src={project.image}
                                        />
                                    ) : null}
                                </div>
                                <p className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                                    {project.category}
                                </p>
                                <h3 className="mt-3 text-xl font-semibold text-black">
                                    {project.title}
                                </h3>
                                <p className="mt-3 flex-1 text-sm leading-6 text-neutral-600">
                                    {project.description}
                                </p>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {project.techStack.map((tech) => (
                                        <Tooltip key={tech}>
                                            <TooltipTrigger asChild>
                                                <span className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-600">
                                                    {tech}
                                                </span>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>
                                                    {tech} used in this project
                                                </p>
                                            </TooltipContent>
                                        </Tooltip>
                                    ))}
                                </div>

                                <div className="mt-6 flex flex-wrap gap-3">
                                    <DialogTrigger className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-neutral-800">
                                        View Project
                                    </DialogTrigger>
                                    <a
                                        className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-black transition-colors hover:border-black"
                                        href={project.githubUrl}
                                    >
                                        GitHub
                                    </a>
                                </div>
                            </article>

                            <DialogContent className="max-w-xl rounded-3xl bg-white p-6">
                                <DialogHeader>
                                    <DialogTitle className="text-2xl font-semibold text-black">
                                        {project.title}
                                    </DialogTitle>
                                    <DialogDescription className="text-base leading-7 text-neutral-600">
                                        {project.details}
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                                    <p className="text-sm font-semibold text-black">
                                        Tech stack
                                    </p>
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {project.techStack.map((tech) => (
                                            <span
                                                className="rounded-full bg-white px-3 py-1 text-xs text-neutral-600 ring-1 ring-neutral-200"
                                                key={tech}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </DialogContent>
                        </Dialog>
                    ))}
                </div>
            </div>
        </section>
    );
}
