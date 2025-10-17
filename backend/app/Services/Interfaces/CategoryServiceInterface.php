<?php

namespace App\Services\Interfaces;

use App\Models\Category;
use Illuminate\Http\Request;

interface CategoryServiceInterface
{
    /**
     * Получить список категорий по городу и родителю.
     */
    public function getCategories(int $cityId, ?int $parentId, int $page = 1, int $limit = 10): array;

    /**
     * Удалить категорию с проверкой потомков и постов.
     */
    public function deleteCategory(int $id): bool;

    public function update(array $data, int $id, Request $request): Category;
}
