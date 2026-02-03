<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return Inertia('Home');
});

Route::get('/about', function () {
    return Inertia('About/About', ['message' => 'Page']);
});
