<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;

class ProjectController extends Controller
{
    public function index()
    {
        return response()->json(['data' => Project::published()->get()]);
    }

    public function show(string $slug)
    {
        return response()->json(['data' => Project::published()->where('slug', $slug)->firstOrFail()]);
    }
}
