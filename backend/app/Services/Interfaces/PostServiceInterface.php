<?php

namespace App\Services\Interfaces;

use Illuminate\Http\Request;

interface PostServiceInterface
{
    public function getPosts(Request $request);
    public function getPost(int $id);
    public function store(array $data);
    public function update(array $data, int $id, Request $request);
    public function delete(int $id);
}
