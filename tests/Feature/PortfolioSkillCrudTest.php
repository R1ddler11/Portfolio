<?php

namespace Tests\Feature;

use App\Models\PortfolioSkill;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PortfolioSkillCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_update_and_delete_about_skills(): void
    {
        // Test login sebagai admin/user agar route CRUD yang dilindungi auth bisa diakses.
        $this->actingAs(User::factory()->create());

        // Create: memastikan route store bisa membuat skill baru dari form admin.
        $this->post(route('admin.content.store', 'skills'), [
            'name' => 'Three.js',
            'category' => 'Creative Tech',
            'level' => 'Exploring',
            'active' => true,
            'sort_order' => 1,
        ])->assertRedirect();

        $skill = PortfolioSkill::query()->firstOrFail();

        // Assert database membuktikan data create benar-benar masuk ke tabel.
        $this->assertDatabaseHas('portfolio_skills', [
            'name' => 'Three.js',
            'category' => 'Creative Tech',
            'level' => 'Exploring',
            'active' => true,
            'sort_order' => 1,
        ]);

        // Update: memastikan route patch bisa mengubah data skill yang sudah ada.
        $this->patch(route('admin.content.update', ['skills', $skill]), [
            'name' => 'Three.js',
            'category' => 'Frontend 3D',
            'level' => 'Practicing',
            'active' => false,
            'sort_order' => 3,
        ])->assertRedirect();

        $this->assertDatabaseHas('portfolio_skills', [
            'id' => $skill->id,
            'category' => 'Frontend 3D',
            'level' => 'Practicing',
            'active' => false,
            'sort_order' => 3,
        ]);

        // Delete: memastikan route destroy benar-benar menghapus skill dari database.
        $this->delete(route('admin.content.destroy', ['skills', $skill]))
            ->assertRedirect();

        $this->assertDatabaseMissing('portfolio_skills', [
            'id' => $skill->id,
        ]);
    }
}
