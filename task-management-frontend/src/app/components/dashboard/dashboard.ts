import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';
import { TaskList } from '../task-list/task-list';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TaskList],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  user: User | null = null;

  constructor(
    private authService: Auth,
    private router: Router
  ){}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
  }

  logout(): void{
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}
