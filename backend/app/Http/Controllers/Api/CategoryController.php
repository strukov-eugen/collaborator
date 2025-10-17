<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\Interfaces\CategoryServiceInterface;
use App\Models\Category;
use Illuminate\Http\JsonResponse;

class CategoryController extends Controller
{
    protected CategoryServiceInterface $service;

    public function __construct(CategoryServiceInterface $service)
    {
        $this->service = $service;
    }

    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'city_id' => 'required|integer|exists:cities,id',
            'parent_id' => 'nullable|integer|exists:categories,id',
            'page' => 'integer|min:1',
            'limit' => 'integer|min:1|max:100',
        ]);

        $result = $this->service->getCategories(
            (int) $validated['city_id'],
            $validated['parent_id'] ?? null,
            $validated['page'] ?? 1,
            $validated['limit'] ?? 10
        );

        return response()->json($result);
    }

    public function destroy(int $id): JsonResponse
    {
        $this->service->deleteCategory($id);

        return response()->json(['message' => 'Категория успешно удалена']);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'parent_id' => 'sometimes|nullable|integer|exists:categories,id',
        ]);

        $category = $this->service->update($validated, $id, $request);

        return response()->json($category);
    }
}
