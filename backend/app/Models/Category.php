<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Kalnoy\Nestedset\NodeTrait;

class Category extends Model
{
    use HasFactory;
    use NodeTrait;

    protected $fillable = ['name', 'parent_id'];

    public function cities() {
        return $this->belongsToMany(City::class, 'category_city');
    }

    public function posts() {
        return $this->hasMany(Post::class);
    }
    
}
