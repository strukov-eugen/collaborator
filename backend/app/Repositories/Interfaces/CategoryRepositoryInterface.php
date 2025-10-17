<?php

namespace App\Repositories\Interfaces;
use App\Models\Category;
use Illuminate\Http\Request;

interface CategoryRepositoryInterface
{
    public function getByCity(int $cityId, ?int $parentId, int $page, int $limit): array;
    public function update(array $data, int $id, Request $request): Category;
    public function delete(int $id): bool;
}
