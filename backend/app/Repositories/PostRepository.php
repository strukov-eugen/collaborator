<?php

namespace App\Repositories;

use App\Models\Post;
use Illuminate\Pagination\LengthAwarePaginator;
use App\Repositories\Interfaces\PostRepositoryInterface;
use Illuminate\Http\Exceptions\HttpResponseException;

class PostRepository implements PostRepositoryInterface
{
    public function getPosts(?int $cityId, ?int $categoryId, int $page = 1, int $perPage = 9): LengthAwarePaginator
    {
        $query = Post::query();

        if ($cityId) $query->where('city_id', $cityId);
        if ($categoryId) $query->where('category_id', $categoryId);
        
        return $query->orderBy('created_at', 'desc')
            ->paginate($perPage, ['*'], 'page', $page);
    }

    public function getPost(int $id)
    {
        return Post::with(['city', 'category'])->findOrFail($id);
    }

    public function store(array $data)
    {
        return Post::create($data);
    }

    public function update(array $data, int $id, ?string $updatedAt = null): Post
    {
        $post = Post::where('id', $id)
            ->where('updated_at', $updatedAt)
            ->first();

        if (!$post) {
            throw new HttpResponseException(response()->json([
                'message' => 'Post was updated by someone else. Please reload.'
            ], 409));
        }

        $post->update($data);
        return $post;
    }

    public function delete(int $id): bool
    {
        $post = Post::findOrFail($id);
        $post->delete();
        return true;
    }
}
