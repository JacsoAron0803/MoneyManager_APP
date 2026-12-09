import { Component } from '@angular/core';
import { MessageService } from '../../services/message'
import { ApiService } from '../../services/api.service'
import { Router, RouterLink } from '@angular/router'
import { FormsModule } from '@angular/forms'
import { AuthService } from '../../services/auth'

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  user = {
    email: '',
    password: ''
  }

  constructor(
    private messageService: MessageService,
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router
  ){}

  login(){
    this.apiService.login(this.user).subscribe({
      next: (res:any) => {
        this.messageService.show('success', 'OK', res.message, 'bi-check-circle-fill');
        this.authService.login(res.token);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.messageService.show('danger','Error', err.error.error,'bi-x-circle-fill');
      }
    })
  }
}
