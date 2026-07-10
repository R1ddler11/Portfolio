import { Head } from '@inertiajs/react';

import About from './components/About';
import Certificates from './components/Certificates';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HeroMotionBreak from './components/HeroMotionBreak';
import Navigation from './components/Navigation';
import Products from './components/Products';
import Projects from './components/Projects';
import SmoothScroll from './components/SmoothScroll';
import StoryPanel from './components/StoryPanel';
import {
    certificates,
    novaPlan,
    products,
    projects,
    skills,
    storyPanels,
} from './data/portfolioData';

export default function PortfolioApp({ content = {} }) {
    const settings = content.settings || {};
    const activeStoryPanels = content.storyPanels?.length
        ? content.storyPanels
        : storyPanels;
    const activeProjects = content.projects?.length
        ? content.projects
        : projects;
    const activeProducts = content.products?.length
        ? content.products
        : products;
    const activeSkills = content.skills?.length ? content.skills : skills;
    const activeCertificates = content.certificates?.length
        ? content.certificates
        : certificates;
    const panelAt = (index) => activeStoryPanels[index] || storyPanels[index];

    return (
        <>
            <Head title="Alfarez Portfolio" />

            <main className="min-h-screen bg-white text-black">
                <SmoothScroll resetKey="portfolio" />
                <Navigation />
                <Hero settings={settings} />
                <HeroMotionBreak />
                <StoryPanel {...panelAt(0)} />
                <About settings={settings} skills={activeSkills} />
                <StoryPanel {...panelAt(1)} />
                <Projects projects={activeProjects} />
                <StoryPanel {...panelAt(2)} />
                <Products products={activeProducts} />
                <StoryPanel {...panelAt(3)} />
                <Certificates certificates={activeCertificates} />
                <StoryPanel {...panelAt(4)} />
                <Footer novaPlan={novaPlan} settings={settings} />
            </main>
        </>
    );
}
