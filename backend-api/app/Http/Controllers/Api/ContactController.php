<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name'    => 'required|string|max:100',
            'email'   => 'required|email|max:150',
            'phone'   => 'nullable|string|max:30',
            'message' => 'required|string|max:3000',
        ]);

        ContactMessage::create($data);

        // Opsional: kirim notifikasi email ke tim
        // Mail::to(config('mail.from.address'))->send(new \App\Mail\NewContact($data));

        return response()->json(['message' => 'Pesan berhasil dikirim.'], 201);
    }
}
