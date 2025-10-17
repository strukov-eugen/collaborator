<?php

namespace App\Repositories;

use App\Models\Category;
use Exception;
use App\Repositories\Interfaces\CategoryRepositoryInterface;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;

class CategoryRepository implements CategoryRepositoryInterface
{
    public function getByCity(int $cityId, ?int $parentId, int $page = 1, int $limit = 10): array
    {
        $query = Category::query()
            ->whereHas('cities', fn($q) => $q->where('city_id', $cityId))
            ->when($parentId, fn($q) => $q->where('parent_id', $parentId))
            ->when(!$parentId, fn($q) => $q->whereNull('parent_id'))
            ->orderBy('_lft'); // используем поле NestedSet

        $paginator = $query->paginate($limit, ['*'], 'page', $page);

        return [
            'data' => collect($paginator->items())->map(fn($cat) => [
                'id' => $cat->id,
                'name' => $cat->name,
                'has_children' => ($cat->_rgt - $cat->_lft) > 1, // проверяем потомков через NestedSet
            ]),
            'meta' => [
                'page' => $paginator->currentPage(),
                'limit' => $paginator->perPage(),
                'total' => $paginator->total(),
                'has_more' => $paginator->hasMorePages(),
            ],
        ];

    }

    /**
     * Обновление категории
     */
    public function update(array $data, int $id, Request $request): Category
    {
        $category = Category::where('id', $id)
            ->where('updated_at', $request->input('updated_at'))
            ->first();

        if (!$category) {
            throw new Exception('Category was updated by someone else. Please reload.');
        }

        $category->update($data);
        return $category;
    }

    /**
     * Удаление категории с проверкой постов
     */
    public function delete(int $id): bool
    {
        $category = Category::findOrFail($id);

        DB::transaction(function () use ($category) {
            // Получаем всех потомков (включая категорию)
            $descendantIds = $category->descendants()->pluck('id')->push($category->id);

            // Проверяем наличие постов
            $hasPosts = \App\Models\Post::whereIn('category_id', $descendantIds)->exists();
            if ($hasPosts) {
                throw new Exception('Нельзя удалить категорию: у неё или её потомков есть объявления.');
            }

            // Удаляем категорию (NestedSet обновит дерево)
            $category->delete();
        });

        return true;
    }

}
