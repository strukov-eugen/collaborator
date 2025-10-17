<?php

namespace App\Services;

use App\Models\Post;
use Illuminate\Http\Request;
use App\Services\Interfaces\PostServiceInterface;
use App\Repositories\Interfaces\PostRepositoryInterface;

class PostService implements PostServiceInterface
{

    protected PostRepositoryInterface $repository;

    public function __construct(PostRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function getPosts(Request $request)
    {
        $page = (int) $request->input('page', 1);
        $perPage = (int) $request->input('per_page', 9);

        $paginator = $this->repository->getPosts(
            $request->input('city_id'),
            $request->input('category_id'),
            $page,
            $perPage
        );

        return [
            'data' => $paginator->items(),
            'meta' => [
                'page' => $paginator->currentPage(),
                'limit' => $paginator->perPage(),
                'total' => $paginator->total(),
                'has_more' => $paginator->hasMorePages(),
            ],
        ];
    }

    public function getPost(int $id)
    {
        return $this->repository->getPost($id);
    }

    public function store(array $data)
    {
        return $this->repository->store($data);
    }

    public function update(array $data, int $id, Request $request) : Post | array
    {
        $updatedAt = $request->input('updated_at');
        return $this->repository->update($data, $id, $updatedAt);
    }

    public function delete(int $id)
    {
        return $this->repository->delete($id);
    }
}