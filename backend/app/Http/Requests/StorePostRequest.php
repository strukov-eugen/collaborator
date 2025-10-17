<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePostRequest extends FormRequest
{

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title'       => 'required|string|max:200',
            'description' => 'required|string|max:500',
            'price'       => 'nullable|numeric',
            'city_id'     => 'required|exists:cities,id',
            'category_id' => 'required|exists:categories,id',
        ];
    }
}