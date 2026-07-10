<?php

namespace Database\Seeders;

use App\Models\Certificate;
use App\Models\IntroFrame;
use App\Models\PortfolioSetting;
use App\Models\PortfolioSkill;
use App\Models\Product;
use App\Models\Project;
use App\Models\StoryPanel;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class PortfolioContentSeeder extends Seeder
{
    public function run(): void
    {
        // Seeder ini mengisi data awal agar portfolio langsung punya konten contoh.
        PortfolioSetting::query()->updateOrCreate(
            ['id' => 1],
            [
                'name' => 'Alfarez',
                'tagline' => 'Student, game developer, and creative web builder.',
                'hero_label' => 'Student / Creative Web Builder',
                'hero_intro' => "Hi, I'm Alfarez -- a student, game developer, and creative web builder exploring the space between interactive design and technology.",
                'hero_summary' => 'My work starts with curiosity: a simple idea, a mechanic, a screen, or a story. From there, I turn concepts into playable, usable, and memorable digital experiences.',
                'bio' => "I'm a student and developer who enjoys turning ideas into interactive projects. I started from curiosity - experimenting with games, interfaces, animation, and code - and slowly shaped that curiosity into real projects. I like building things that feel simple on the surface, but meaningful when people interact with them.",
                'email' => 'hello@alfarez.dev',
                'social_links' => [
                    ['label' => 'GitHub', 'url' => '#'],
                    ['label' => 'LinkedIn', 'url' => '#'],
                    ['label' => 'Instagram', 'url' => '#'],
                ],
                'footer_headline' => "Let's build something meaningful.",
                'footer_copy' => 'Thanks for visiting my portfolio. This is still a growing space -- just like my journey as a developer.',
            ],
        );

        $this->seedIntroFrames();
        $this->seedStoryPanels();
        $this->seedProjects();
        $this->seedProducts();
        $this->seedSkills();
        $this->seedCertificates();
    }

    protected function seedIntroFrames(): void
    {
        // Intro frame disimpan terpisah agar prologue bisa dikelola sebagai data.
        $frames = [
            ['Frame 01', 'At first, there is only a blank screen.', 'No menu. No cards. No project grid. Just the quiet moment before an idea decides what shape it wants to become. For Alfarez, that blank space is where experiments begin: a mechanic, a layout, a motion idea, or a tiny scene waiting to be tested.'],
            ['Frame 02', 'Then the question starts moving.', 'What if a mechanic could become a feeling? What if a website could carry rhythm? Game development gives the work timing, web development gives it structure, and creative technology connects both into something people can interact with.'],
            ['Frame 03', 'Now the real interface can appear.', 'This portfolio is not the beginning. It is the moment after the rough versions, prototypes, lessons, and small projects have started to form a path. Keep scrolling. When this prologue ends, the main portfolio opens and this intro stays behind until refresh.'],
        ];

        foreach ($frames as $index => [$kicker, $title, $body]) {
            // updateOrCreate mencegah data duplikat saat seeder dijalankan berkali-kali.
            IntroFrame::query()->updateOrCreate(
                ['title' => $title],
                compact('kicker', 'title', 'body') + ['active' => true, 'sort_order' => $index + 1],
            );
        }
    }

    protected function seedStoryPanels(): void
    {
        // Story panel adalah narasi pendek yang menjadi transisi antar section.
        $panels = [
            ['Scene 02 / The Origin', 'Before the work, there was curiosity.', 'Alfarez begins from small questions: what if this moved, what if this clicked, what if a screen could feel like a game moment?', 'The next part slows down and explains the person behind the experiments.', '', ''],
            ['Scene 03 / Things Built', 'Curiosity turns into prototypes.', 'After the origin, the story becomes practical. Ideas become mechanics, interfaces, dashboards, and small systems that can be tested.', 'This is where the portfolio moves from who Alfarez is into what Alfarez has made.', '', ''],
            ['Scene 04 / Things Shared', 'Some experiments are meant to leave the folder.', 'A private build can become a template, a tool, an asset pack, or a small product that helps someone else start faster.', 'The next section collects those shareable ideas.', 'center', ''],
            ['Scene 05 / Motion', 'Static is clear. Motion gives it rhythm.', 'The goal is not to animate everything. The goal is to make the right words, moments, and interactions feel alive.', 'This is the bridge into the motion showcase.', '', 'dark'],
            ['Scene 06 / Growth', 'Every proof is just another checkpoint.', 'Certificates do not finish the story. They mark the practice, discipline, and learning that make the next project better.', 'The next part shows those checkpoints without turning them into the whole identity.', '', ''],
            ['Scene 07 / Closing', 'The next build starts after this page.', 'If the story feels unfinished, that is the point. Alfarez is still building, still learning, and still turning ideas into experiences.', 'The final section turns the story into an invitation.', 'center', 'dark'],
        ];

        foreach ($panels as $index => [$eyebrow, $title, $text, $note, $align, $tone]) {
            StoryPanel::query()->updateOrCreate(
                ['title' => $title],
                compact('eyebrow', 'title', 'text', 'note', 'align', 'tone') + ['active' => true, 'sort_order' => $index + 1],
            );
        }
    }

    protected function seedProjects(): void
    {
        // Project contoh dipakai sebagai data awal sebelum admin menambahkan data asli.
        $projects = [
            ['Pixel Adventure Prototype', 'Game', 'A small game prototype where I explored movement, timing, and simple player interaction.', 'This project represents the first checkpoint in learning how players read motion, timing, and feedback inside a playable space.', ['Unity', 'C#', 'Game Design']],
            ['Interactive Portfolio Concept', 'Web', 'A web experience focused on storytelling, clean layout, and subtle motion.', 'A portfolio direction built around narrative sections, calm spacing, and animation that supports the content instead of overpowering it.', ['React', 'Tailwind', 'Motion']],
            ['Laravel Dashboard Experiment', 'Full Stack', 'A dashboard experiment built to understand backend structure, routing, and frontend data display.', 'A learning build for connecting Laravel routes, React views, and structured data in a way that can later grow into admin-managed content.', ['Laravel', 'React', 'Tailwind']],
            ['Game UI System', 'UI', 'A UI concept for game menus, HUD elements, and interactive player screens.', 'A visual system for thinking about player-facing menus, readable hierarchy, and quick interaction states.', ['Figma', 'React', 'Tailwind']],
        ];

        foreach ($projects as $index => [$title, $category, $description, $details, $techStack]) {
            // Slug menjadi kunci unik agar data yang sama diupdate, bukan dibuat ulang.
            Project::query()->updateOrCreate(
                ['slug' => Str::slug($title)],
                [
                    'title' => $title,
                    'category' => $category,
                    'description' => $description,
                    'details' => $details,
                    'tech_stack' => $techStack,
                    'demo_url' => '#',
                    'github_url' => '#',
                    'status' => 'Published',
                    'featured' => $index < 2,
                    'sort_order' => $index + 1,
                ],
            );
        }
    }

    protected function seedProducts(): void
    {
        // Produk contoh sudah diberi image fallback supaya kartu public terlihat rapi.
        $products = [
            ['Game UI Asset Pack', 'A collection of simple interface elements for game menus, HUDs, and prototypes.', 'Coming Soon', '/images/products/game-ui-asset-pack.svg'],
            ['Portfolio Starter Template', 'A minimal black-and-white portfolio starter for developers who want a clean online presence.', 'Draft', '/images/products/portfolio-starter-template.svg'],
            ['Developer Motion Components', 'Small motion-focused UI components designed for storytelling websites.', 'In Progress', '/images/products/developer-motion-components.svg'],
            ['Minimal Laravel React Kit', 'A simple starter structure for Laravel, React, and Tailwind experiments.', 'Planned', '/images/products/minimal-laravel-react-kit.svg'],
        ];

        foreach ($products as $index => [$name, $description, $status, $image]) {
            Product::query()->updateOrCreate(
                ['slug' => Str::slug($name)],
                [
                    'name' => $name,
                    'description' => $description,
                    'status' => $status,
                    'image' => $image,
                    'product_url' => '#contact',
                    'action' => 'View Product',
                    'sort_order' => $index + 1,
                ],
            );
        }
    }

    protected function seedSkills(): void
    {
        // Skill About section juga diseed agar CRUD langsung punya data awal.
        $skills = [
            ['Unity', 'Game Development', 'Practicing'],
            ['C#', 'Game Development', 'Learning'],
            ['Game Design', 'Game Development', 'Exploring'],
            ['Laravel', 'Backend', 'Practicing'],
            ['React', 'Frontend', 'Comfortable'],
            ['Tailwind CSS', 'Frontend', 'Comfortable'],
            ['JavaScript', 'Frontend', 'Comfortable'],
            ['Radix UI', 'Frontend', 'Exploring'],
            ['GSAP', 'Motion', 'Exploring'],
            ['Motion', 'Motion', 'Exploring'],
            ['Creative Coding', 'Creative Tech', 'Exploring'],
            ['UI Prototyping', 'Design', 'Practicing'],
        ];

        foreach ($skills as $index => [$name, $category, $level]) {
            PortfolioSkill::query()->updateOrCreate(
                ['name' => $name],
                [
                    'category' => $category,
                    'level' => $level,
                    'active' => true,
                    'sort_order' => $index + 1,
                ],
            );
        }
    }

    protected function seedCertificates(): void
    {
        // Certificate contoh menjadi placeholder sampai admin upload gambar sertifikat asli.
        $certificates = [
            ['Web Development Fundamentals', 'Online Course', 2025, 'A foundation step for understanding semantic structure, layout, styling, and responsive web pages.'],
            ['Game Development Basics', 'Learning Platform', 2025, 'A learning milestone for mechanics, player feedback, prototyping, and interactive thinking.'],
            ['React Frontend Course', 'Online Course', 2026, 'A practice path for components, state, reusable UI, and frontend architecture.'],
            ['Laravel Backend Course', 'Learning Platform', 2026, 'A backend milestone for routing, models, database structure, authentication, and admin planning.'],
        ];

        foreach ($certificates as $index => [$name, $issuer, $year, $description]) {
            Certificate::query()->updateOrCreate(
                ['name' => $name],
                compact('name', 'issuer', 'year', 'description') + [
                    'certificate_url' => '#',
                    'sort_order' => $index + 1,
                ],
            );
        }
    }
}
