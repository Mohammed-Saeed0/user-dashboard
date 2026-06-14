// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserCard } from './user-card/user-card';
// import { NgForOf } from "../../node_modules/@angular/common/types/_common_module-chunk";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, UserCard, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('user-dashboard');
  title = 'user-dashboard';
  userName = 'Mohamed';
  // imageUrl =
  imageUrl = 'https://angular.io/assets/images/logos/angular/angular.png';
  changeName(){
    this.userName = this.userName === "Mohamed" ? "ahmed" : "Mohamed";
  }

  adminName = 'ali';
  users =
  [
    {id: 1, name: "toba"},
    {id: 2, name: "said"},
    {id: 3, name: "omar"}
  ]

  deleteUser(id: number) {
    this.users = this.users.filter(user => user.id !== id)
  }
}
