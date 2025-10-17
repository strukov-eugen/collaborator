<?php

namespace App\Services;

use App\Models\Category;
use Illuminate\Http\Request;
use App\Services\Interfaces\CategoryServiceInterface;
use App\Repositories\Interfaces\CategoryRepositoryInterface;

class CategoryService implements CategoryServiceInterface
{
    protected CategoryRepositoryInterface $repository;

    public function __construct(CategoryRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    /**
     * Получить список категорий по городу и родителю.
     */
    public function getCategories(int $cityId, ?int $parentId, int $page = 1, int $limit = 10) : array
    {
        return $this->repository->getByCity($cityId, $parentId, $page, $limit);
    }

    public function update(array $data, int $id, Request $request): Category
    {
        return $this->repository->update($data, $id, $request);
    }

    /**
     * Удаление категории с проверкой потомков и постов.
     */
    public function deleteCategory(int $id): bool
    {
        return $this->repository->delete($id);
    }

}