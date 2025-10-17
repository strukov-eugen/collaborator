<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\User;
use App\Models\City;
use App\Models\Category;
use App\Models\Post;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Тестовый пользователь
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        // Создаём города
        $cities = collect([
            'Kyiv', 'Lviv', 'Odesa', 'Dnipro', 'Kharkiv', 'Vinnytsia', 'Ivano-Frankivsk'
        ])->map(fn($name) => City::create(['name' => $name]));

        // Создаём категории для каждого города
        $allCategories = collect();
        foreach ($cities as $city) {
            $categories = $this->createCategoriesForCity($city->id, 3, 2, 4);
            $allCategories = $allCategories->merge($categories);

            // Создаём посты
            Post::factory(1000)->make()->each(function ($post) use ($city, $allCategories) {
                $post->city_id = $city->id;
                $post->category_id = $allCategories->random()->id;
                $post->save();
            });

        }

    }

    /**
     * Рекурсивное создание категорий с NestedSet для конкретного города
     */
    private function createCategoriesForCity(int $cityId, int $maxDepth = 3, int $minChildren = 2, int $maxChildren = 5, $parent = null, int $depth = 0, $all = null)
    {
        $all = $all ?? collect();

        $numCategories = rand($minChildren, $maxChildren);

        for ($i = 0; $i < $numCategories; $i++) {
            $category = Category::create([
                'name' => 'Category ' . Str::random(5),
                'parent_id' => $parent?->id,
            ]);

            // Привязка категории к городу через pivot
            $category->cities()->attach($cityId);

            $all->push($category);

            // Рекурсивное создание подкатегорий
            if ($depth < $maxDepth - 1) {
                $this->createCategoriesForCity($cityId, $maxDepth, $minChildren, $maxChildren, $category, $depth + 1, $all);
            }
        }

        return $all;
    }
}
