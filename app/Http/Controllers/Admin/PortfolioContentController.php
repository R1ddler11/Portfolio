<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Certificate;
use App\Models\PortfolioSetting;
use App\Models\PortfolioSkill;
use App\Models\Product;
use App\Models\Project;
use App\Models\StoryPanel;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class PortfolioContentController extends Controller
{
    // Mapping ini membuat satu controller bisa menangani banyak resource CRUD.
    protected array $types = [
        'story-panels' => StoryPanel::class,
        'projects' => Project::class,
        'products' => Product::class,
        'skills' => PortfolioSkill::class,
        'certificates' => Certificate::class,
    ];

    public function updateSettings(Request $request): RedirectResponse
    {
        // Validasi memastikan input admin aman sebelum masuk ke tabel portfolio_settings.
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'tagline' => ['nullable', 'string', 'max:255'],
            'hero_label' => ['nullable', 'string', 'max:255'],
            'hero_intro' => ['nullable', 'string'],
            'hero_summary' => ['nullable', 'string'],
            'bio' => ['nullable', 'string'],
            'email' => ['nullable', 'email', 'max:255'],
            'social_links' => ['nullable', 'string'],
            'profile_image' => ['nullable', 'string', 'max:255'],
            'profile_image_upload' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,gif,svg', 'max:5120'],
            'hero_preview_image' => ['nullable', 'string', 'max:255'],
            'hero_preview_image_upload' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,gif,svg', 'max:5120'],
            'lanyard_card_model' => ['nullable', 'string', 'max:255'],
            'lanyard_card_model_upload' => ['nullable', 'file', 'extensions:glb,gltf', 'max:20480'],
            'lanyard_card_image' => ['nullable', 'string', 'max:255'],
            'lanyard_card_image_upload' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,gif,svg', 'max:5120'],
            'lanyard_card_back_image' => ['nullable', 'string', 'max:255'],
            'lanyard_card_back_image_upload' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,gif,svg', 'max:5120'],
            'lanyard_band_texture' => ['nullable', 'string', 'max:255'],
            'lanyard_band_texture_upload' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,gif,svg', 'max:5120'],
            'footer_headline' => ['nullable', 'string', 'max:255'],
            'footer_copy' => ['nullable', 'string'],
        ]);

        // Social links ditulis sebagai teks multiline di form, lalu diubah menjadi array.
        $data['social_links'] = $this->parseSocialLinks($data['social_links'] ?? '');

        // Jika admin upload file, path hasil upload akan menggantikan field URL terkait.
        $this->storeUpload($request->file('profile_image_upload'), $data, 'profile_image', 'identity');
        $this->storeUpload($request->file('hero_preview_image_upload'), $data, 'hero_preview_image', 'identity');
        $this->storeUpload($request->file('lanyard_card_model_upload'), $data, 'lanyard_card_model', 'lanyard');
        $this->storeUpload($request->file('lanyard_card_image_upload'), $data, 'lanyard_card_image', 'lanyard');
        $this->storeUpload($request->file('lanyard_card_back_image_upload'), $data, 'lanyard_card_back_image', 'lanyard');
        $this->storeUpload($request->file('lanyard_band_texture_upload'), $data, 'lanyard_band_texture', 'lanyard');

        // Field *_upload hanya dipakai saat request, tidak disimpan sebagai kolom database.
        Arr::forget($data, [
            'profile_image_upload',
            'hero_preview_image_upload',
            'lanyard_card_model_upload',
            'lanyard_card_image_upload',
            'lanyard_card_back_image_upload',
            'lanyard_band_texture_upload',
        ]);

        // firstOrNew membuat data setting pertama jika belum ada, lalu update isi form.
        PortfolioSetting::query()->firstOrNew()->fill($data)->save();

        return back()->with('success', 'Portfolio identity updated.');
    }

    public function store(Request $request, string $type): RedirectResponse
    {
        // Ambil model berdasarkan type URL, misalnya products -> App\Models\Product.
        $modelClass = $this->modelClass($type);
        $data = $this->validatedData($request, $type);

        // prepareData merapikan data khusus tiap resource sebelum disimpan.
        $modelClass::query()->create($this->prepareData($type, $data));

        return back()->with('success', 'Portfolio item created.');
    }

    public function update(Request $request, string $type, int $id): RedirectResponse
    {
        // Cari item yang diedit berdasarkan type dan id, lalu validasi request-nya.
        $model = $this->findModel($type, $id);
        $data = $this->validatedData($request, $type, $model);

        $model->fill($this->prepareData($type, $data, $model))->save();

        return back()->with('success', 'Portfolio item updated.');
    }

    public function destroy(string $type, int $id): RedirectResponse
    {
        // Delete juga memakai type generic supaya semua resource memakai pola route yang sama.
        $this->findModel($type, $id)->delete();

        return back()->with('success', 'Portfolio item deleted.');
    }

    protected function validatedData(Request $request, string $type, ?Model $model = null): array
    {
        // Rule validasi dipilih sesuai resource yang sedang diproses.
        return $request->validate(match ($type) {
            'story-panels' => [
                'eyebrow' => ['nullable', 'string', 'max:255'],
                'title' => ['required', 'string', 'max:255'],
                'text' => ['required', 'string'],
                'note' => ['nullable', 'string'],
                'align' => ['nullable', Rule::in(['', 'center'])],
                'tone' => ['nullable', Rule::in(['', 'dark'])],
                'active' => ['boolean'],
                'sort_order' => ['nullable', 'integer', 'min:0'],
            ],
            'projects' => [
                'title' => ['required', 'string', 'max:255'],
                'slug' => ['nullable', 'string', 'max:255'],
                'category' => ['nullable', 'string', 'max:255'],
                'description' => ['required', 'string'],
                'details' => ['nullable', 'string'],
                'tech_stack' => ['nullable', 'string'],
                'image' => ['nullable', 'string', 'max:255'],
                'image_upload' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,gif,svg', 'max:20480'],
                'demo_url' => ['nullable', 'string', 'max:255'],
                'github_url' => ['nullable', 'string', 'max:255'],
                'status' => ['nullable', 'string', 'max:255'],
                'featured' => ['boolean'],
                'sort_order' => ['nullable', 'integer', 'min:0'],
            ],
            'products' => [
                'name' => ['required', 'string', 'max:255'],
                'slug' => ['nullable', 'string', 'max:255'],
                'description' => ['required', 'string'],
                'status' => ['nullable', 'string', 'max:255'],
                'price' => ['nullable', 'numeric', 'min:0'],
                'image' => ['nullable', 'string', 'max:255'],
                'image_upload' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,gif,svg', 'max:20480'],
                'product_url' => ['nullable', 'string', 'max:255'],
                'action' => ['nullable', 'string', 'max:255'],
                'sort_order' => ['nullable', 'integer', 'min:0'],
            ],
            'skills' => [
                'name' => ['required', 'string', 'max:255'],
                'category' => ['nullable', 'string', 'max:255'],
                'level' => ['nullable', 'string', 'max:255'],
                'active' => ['boolean'],
                'sort_order' => ['nullable', 'integer', 'min:0'],
            ],
            'certificates' => [
                'name' => ['required', 'string', 'max:255'],
                'issuer' => ['nullable', 'string', 'max:255'],
                'year' => ['nullable', 'integer', 'min:1900', 'max:2100'],
                'description' => ['nullable', 'string'],
                'image' => ['nullable', 'string', 'max:255'],
                'image_upload' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,gif,svg', 'max:5120'],
                'sort_order' => ['nullable', 'integer', 'min:0'],
            ],
        });
    }

    protected function prepareData(string $type, array $data, ?Model $model = null): array
    {
        // sort_order selalu integer supaya urutan tampil konsisten di public site.
        $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

        // Checkbox dari form kadang hadir sebagai string, jadi dipaksa menjadi boolean.
        if (Arr::has($data, 'active')) {
            $data['active'] = (bool) $data['active'];
        }

        if (Arr::has($data, 'featured')) {
            $data['featured'] = (bool) $data['featured'];
        }

        if ($type === 'projects') {
            // Slug unik dipakai untuk identitas project dan mencegah tabrakan URL/data.
            $data['slug'] = $this->uniqueSlug(Project::class, $data['slug'] ?: $data['title'], $model);
            // Tech stack dari textarea dipisah menjadi array agar mudah dirender sebagai badge.
            $data['tech_stack'] = $this->parseList($data['tech_stack'] ?? '');
            $this->storeUpload(request()->file('image_upload'), $data, 'image', 'projects');
        }

        if ($type === 'products') {
            $data['slug'] = $this->uniqueSlug(Product::class, $data['slug'] ?: $data['name'], $model);
            // Harga boleh kosong, jadi string kosong diubah menjadi null untuk database.
            $data['price'] = $data['price'] === '' ? null : $data['price'];
            $data['action'] = $data['action'] ?: 'View Product';
            $this->storeUpload(request()->file('image_upload'), $data, 'image', 'products');
        }

        if ($type === 'certificates' && ($data['year'] ?? '') === '') {
            $data['year'] = null;
        }

        if ($type === 'certificates') {
            // Certificate sekarang memakai image popup, jadi certificate_url tidak dipakai.
            $data['certificate_url'] = null;
            $this->storeUpload(request()->file('image_upload'), $data, 'image', 'certificates');
        }

        // Sama seperti setting upload, file upload tidak disimpan sebagai nama kolom.
        Arr::forget($data, 'image_upload');

        return $data;
    }

    protected function findModel(string $type, int $id): Model
    {
        $modelClass = $this->modelClass($type);

        // findOrFail otomatis mengembalikan 404 kalau item tidak ada.
        return $modelClass::query()->findOrFail($id);
    }

    protected function modelClass(string $type): string
    {
        // Type yang tidak dikenal ditolak supaya user tidak bisa mengakses model sembarang.
        abort_unless(array_key_exists($type, $this->types), 404);

        return $this->types[$type];
    }

    protected function uniqueSlug(string $modelClass, string $value, ?Model $model = null): string
    {
        // Slug dibuat dari teks, lalu diberi angka jika sudah dipakai item lain.
        $base = Str::slug($value) ?: Str::random(8);
        $slug = $base;
        $counter = 2;

        while (
            $modelClass::query()
                ->where('slug', $slug)
                ->when($model, fn ($query) => $query->whereKeyNot($model->getKey()))
                ->exists()
        ) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }

    protected function parseList(string $value): array
    {
        // Input bisa dipisahkan pakai koma atau baris baru, hasilnya menjadi array bersih.
        return collect(preg_split('/[\n,]+/', $value))
            ->map(fn ($item) => trim($item))
            ->filter()
            ->values()
            ->all();
    }

    protected function parseSocialLinks(string $value): array
    {
        // Format admin: Label|URL per baris, lalu dipetakan menjadi array label dan url.
        return collect(preg_split('/\r\n|\r|\n/', $value))
            ->map(function ($line) {
                [$label, $url] = array_pad(array_map('trim', explode('|', $line, 2)), 2, '');

                return compact('label', 'url');
            })
            ->filter(fn ($link) => $link['label'] !== '' && $link['url'] !== '')
            ->values()
            ->all();
    }

    protected function storeUpload(?UploadedFile $file, array &$data, string $field, string $folder): void
    {
        if (! $file) {
            return;
        }

        // File disimpan di storage/app/public/portfolio/{folder}, lalu URL publiknya disimpan.
        $path = $file->store("portfolio/{$folder}", 'public');
        $data[$field] = Storage::url($path);
    }
}
