<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\City;
use App\Models\Category;
use App\Models\Post;
use Illuminate\Foundation\Testing\RefreshDatabase;

class CategoryPostApiTest extends TestCase
{
    use RefreshDatabase;

    protected City $city;
    protected Category $parentCategory;
    protected Category $childCategory;
    protected Post $post;

    protected function setUp(): void
    {
        parent::setUp();

        $this->city = City::factory()->create(['name' => 'Kyiv']);

        $this->parentCategory = Category::create(['name' => 'Parent']);
        $this->parentCategory->cities()->attach($this->city->id);

        $this->childCategory = Category::create(['name' => 'Child', 'parent_id' => $this->parentCategory->id]);
        $this->childCategory->cities()->attach($this->city->id);

        $this->post = Post::create([
            'title' => 'Test Post',
            'description' => 'Description',
            'price' => 100,
            'city_id' => $this->city->id,
            'category_id' => $this->childCategory->id,
        ]);
    }

    /** @test */
    public function get_all_cities()
    {
        $response = $this->getJson('/api/cities');

        $response->assertStatus(200)
            ->assertJsonFragment(['name' => 'Kyiv']);
    }

    /** @test */
    public function get_categories_by_city()
    {
        $response = $this->getJson("/api/categories?city_id={$this->city->id}");

        $response->assertStatus(200)
            ->assertJsonFragment([
                'id' => $this->parentCategory->id,
                'has_children' => true,
            ]);
    }

    /** @test */
    public function get_categories_by_city_and_parent()
    {
        $response = $this->getJson("/api/categories?city_id={$this->city->id}&parent_id={$this->parentCategory->id}");

        $response->assertStatus(200)
            ->assertJsonFragment(['id' => $this->childCategory->id])
            ->assertJsonMissing(['id' => $this->parentCategory->id]);
    }

    /** @test */
    public function get_categories_with_pagination()
    {
        // создаём ещё 15 категорий
        Category::factory(15)->create()->each(fn($cat) => $cat->cities()->attach($this->city->id));

        $response = $this->getJson("/api/categories?city_id={$this->city->id}&page=2&limit=10");

        $response->assertStatus(200)
            ->assertJsonStructure(['data', 'meta'])
            ->assertJsonFragment(['page' => 2]);
    }

    /** @test */
    public function get_posts_by_city_and_category()
    {
        $response = $this->getJson("/api/posts?city_id={$this->city->id}&category_id={$this->childCategory->id}");

        $response->assertStatus(200)
            ->assertJsonFragment(['title' => 'Test Post']);
    }

    /** @test */
    public function get_posts_with_pagination()
    {
        Post::factory(15)->create(['city_id' => $this->city->id, 'category_id' => $this->childCategory->id]);

        $response = $this->getJson("/api/posts?city_id={$this->city->id}&category_id={$this->childCategory->id}&page=2&limit=10");

        $response->assertStatus(200)
            ->assertJsonStructure(['data', 'meta'])
            ->assertJsonFragment(['page' => 2]);
    }
}
