<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class City extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = ['name'];

    public function categories() {
        return $this->belongsToMany(Category::class, 'category_city');
    }

    public function posts() {
        return $this->hasMany(Post::class);
    }

    protected static function booted()
    {
        static::deleting(function ($city) {
            if ($city->posts()->exists()) {
                throw new \Exception("Cannot delete city with existing posts");
            }
        });
    }
}

