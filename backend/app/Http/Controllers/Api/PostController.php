<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\AddPostRequest;
use Illuminate\Http\Request;
use App\Models\Post;
use App\Services\Interfaces\PostServiceInterface;
use App\Http\Requests\UpdatePostRequest;

class PostController extends Controller
{

    protected PostServiceInterface $postService;

    public function __construct(PostServiceInterface $postService)
    {
        $this->postService = $postService;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        return response()->json($this->postService->getPosts($request));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(AddPostRequest $request)
    {
        $data = $request->validated();

        // если есть файл изображения, сохраняем его
        // if ($request->hasFile('image')) {
        //     $data['image'] = $request->file('image')->store('posts', 'public');
        // }

        $post = $this->postService->store($data);
        return response()->json($post, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        return response()->json($this->postService->getPost($id));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePostRequest $request, $id)
    {
        $post = $this->postService->update($request->validated(), $id, $request);
        return response()->json($post);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        Post::findOrFail($id)->delete();
        return response()->noContent();
    }

}
