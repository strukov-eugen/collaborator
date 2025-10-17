<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePostRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title'       => 'sometimes|required|string|max:200',
            'description' => 'sometimes|required|string|max:500',
            'price'       => 'sometimes|nullable|numeric|min:0',
            'city_id'     => 'sometimes|required|exists:cities,id',
            'category_id' => 'sometimes|required|exists:categories,id',
        ];
    }
}
