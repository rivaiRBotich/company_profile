<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = ['slug', 'title', 'category', 'tagline', 'description', 'features', 'tech', 'color', 'sort', 'is_published'];

    protected $casts = ['features' => 'array', 'tech' => 'array', 'is_published' => 'boolean'];

    public function scopePublished($q) { return $q->where('is_published', true)->orderBy('sort'); }
}
