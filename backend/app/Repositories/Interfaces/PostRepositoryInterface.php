<?php

namespace App\Repositories\Interfaces;

use Illuminate\Pagination\LengthAwarePaginator;

interface PostRepositoryInterface
{
    public function getPosts(?int $cityId, ?int $categoryId, int $page = 1, int $perPage = 9): LengthAwarePaginator;
    public function getPost(int $id);
    public function store(array $data);
    public function update(array $data, int $id, ?string $updatedAt = null);
    public function delete(int $id): bool;
}
