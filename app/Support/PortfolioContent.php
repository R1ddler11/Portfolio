<?php

namespace App\Support;

use App\Models\Certificate;
use App\Models\PortfolioSetting;
use App\Models\PortfolioSkill;
use App\Models\Product;
use App\Models\Project;
use App\Models\StoryPanel;
use Illuminate\Support\Collection;

class PortfolioContent
{
    public static function publicPayload(): array
    {
        // Payload public hanya berisi data yang dibutuhkan halaman portfolio.
        return [
            'settings' => self::settingsForPublic(),
            // Story panel difilter active supaya admin bisa menyembunyikan section bridge.
            'storyPanels' => self::activeOrdered(StoryPanel::query())->map(fn (StoryPanel $panel) => [
                'eyebrow' => $panel->eyebrow,
                'title' => $panel->title,
                'text' => $panel->text,
                'note' => $panel->note,
                'align' => $panel->align,
                'tone' => $panel->tone,
            ])->values(),
            // Field database diubah ke format camelCase yang dipakai komponen React.
            'projects' => self::ordered(Project::query())->map(fn (Project $project) => [
                'title' => $project->title,
                'category' => $project->category ?: $project->status,
                'description' => $project->description,
                'details' => $project->details ?: $project->description,
                'techStack' => $project->tech_stack ?: [],
                'image' => $project->image,
                'demoUrl' => $project->demo_url ?: '#',
                'githubUrl' => $project->github_url ?: '#',
            ])->values(),
            'products' => self::ordered(Product::query())->map(fn (Product $product) => [
                'name' => $product->name,
                'description' => $product->description,
                'status' => $product->status,
                'action' => $product->action ?: 'View Product',
                'image' => $product->image,
                'productUrl' => $product->product_url ?: '#contact',
            ])->values(),
            // Skill active saja yang muncul di About section.
            'skills' => self::activeOrdered(PortfolioSkill::query())->map(fn (PortfolioSkill $skill) => [
                'name' => $skill->name,
                'category' => $skill->category,
                'level' => $skill->level,
            ])->values(),
            'certificates' => self::ordered(Certificate::query())->map(fn (Certificate $certificate) => [
                'name' => $certificate->name,
                'issuer' => $certificate->issuer,
                'year' => $certificate->year,
                'description' => $certificate->description,
                'image' => $certificate->image,
                'certificateUrl' => $certificate->image ?: '#',
            ])->values(),
        ];
    }

    public static function adminPayload(): array
    {
        // Payload admin berisi data mentah agar form CRUD bisa mengisi value awal.
        return [
            'settings' => self::settingsForAdmin(),
            'storyPanels' => self::adminItems(StoryPanel::query()),
            'projects' => self::ordered(Project::query())->map(function (Project $project) {
                return [
                    ...$project->toArray(),
                    // Tech stack disimpan array, tapi form admin lebih mudah diedit sebagai teks.
                    'tech_stack' => collect($project->tech_stack ?: [])->join(', '),
                ];
            })->values(),
            'products' => self::adminItems(Product::query()),
            'skills' => self::adminItems(PortfolioSkill::query()),
            'certificates' => self::adminItems(Certificate::query()),
        ];
    }

    protected static function settingsForPublic(): ?array
    {
        // Setting cuma satu record utama, berisi identitas portfolio.
        $settings = PortfolioSetting::query()->first();

        if (! $settings) {
            return null;
        }

        return [
            'name' => $settings->name,
            'tagline' => $settings->tagline,
            'heroLabel' => $settings->hero_label,
            'heroIntro' => $settings->hero_intro,
            'heroSummary' => $settings->hero_summary,
            'bio' => $settings->bio,
            'email' => $settings->email,
            'socialLinks' => $settings->social_links ?: [],
            'profileImage' => $settings->profile_image,
            'heroPreviewImage' => $settings->hero_preview_image,
            'lanyardCardModel' => $settings->lanyard_card_model,
            'lanyardCardImage' => $settings->lanyard_card_image,
            'lanyardCardBackImage' => $settings->lanyard_card_back_image,
            'lanyardBandTexture' => $settings->lanyard_band_texture,
            'footerHeadline' => $settings->footer_headline,
            'footerCopy' => $settings->footer_copy,
        ];
    }

    protected static function settingsForAdmin(): array
    {
        $settings = PortfolioSetting::query()->first();

        if (! $settings) {
            // Default kosong menjaga dashboard tetap bisa dibuka walau database belum diseed.
            return [
                'name' => 'Alfarez',
                'tagline' => '',
                'hero_label' => '',
                'hero_intro' => '',
                'hero_summary' => '',
                'bio' => '',
                'email' => '',
                'social_links' => '',
                'profile_image' => '',
                'hero_preview_image' => '',
                'lanyard_card_model' => '',
                'lanyard_card_image' => '',
                'lanyard_card_back_image' => '',
                'lanyard_band_texture' => '',
                'footer_headline' => '',
                'footer_copy' => '',
            ];
        }

        return [
            ...$settings->toArray(),
            // Social links array diubah kembali menjadi format multiline untuk textarea admin.
            'social_links' => collect($settings->social_links ?: [])
                ->map(fn (array $link) => trim(($link['label'] ?? '').'|'.($link['url'] ?? '')))
                ->filter()
                ->join("\n"),
        ];
    }

    protected static function ordered($query): Collection
    {
        // Semua konten portfolio diurutkan manual dari sort_order, lalu id sebagai fallback.
        return $query->orderBy('sort_order')->orderBy('id')->get();
    }

    protected static function activeOrdered($query): Collection
    {
        // Versi public hanya mengambil item yang status active-nya true.
        return $query->where('active', true)->orderBy('sort_order')->orderBy('id')->get();
    }

    protected static function adminItems($query): Collection
    {
        // Admin butuh semua kolom model untuk diedit ulang di form.
        return self::ordered($query)->map(fn ($item) => $item->toArray())->values();
    }
}
