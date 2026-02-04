<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class UserController extends Controller
{
    public function index(){
        $users  =   User::all();
        return inertia('Users/Index', ['users' => $users]);
    }

    public function view($id){
        $user   =   User::findOrFail($id);
        return inertia('Users/View', ['user' => $user]);
    }

    public function create(){
        return inertia('Users/Create', ['users' => $users]);
    }

    public function store($id){

        return inertia('Users/View', ['users' => $users]);// redirect
    }

    public function edit($id){
        $user   =   User::findOrFail($id);
        return inertia('Users/View', ['user' => $user]);
    }

    public function update($id){
        $user   =   User::findOrFail($id);
        return inertia('Users/View', ['users' => $users]);
    }

    public function destroy($id){
        $user   =   User::findOrFail($id);
        return inertia('Users/View', ['users' => $users]);// redirect
    }
}
