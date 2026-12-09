import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth';
import { ApiService } from '../../services/api.service';
import { MessageService } from '../../services/message';
import { Router } from '@angular/router';
import { User } from '../../interfaces/user.interface';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  
  user:User = {
    name: '',
    email: '',
    confirm: '',
    password: '',
    ID: 0,
    role: ''
  }

  oldpass:string = '';
  newpass:string = '';
  confirmpass:string = '';

  constructor(
    private authService:AuthService,
    private apiService:ApiService,
    private messageService:MessageService,
    private router:Router
  ) {}

  ngOnInit() {
    this.user = this.authService.loggedUser();
  }

  
  updateProfile() {
    let data = {
      name: this.user.name,
      email: this.user.email
    };

    let ID = this.user.ID.toString();

    this.apiService.update('auth/profile', ID, data).subscribe({
      next: (res: any) => {
        this.authService.login(res.token);
        this.messageService.show(
          'success',
          'OK',
          'Profile updated successfully!',
          'bi-check-circle-fill'
        );
      },
      error: (err: any) => {
        this.messageService.show('danger', 'Error', err.error.error);
      }
    });
  }


  updatePassword(){
    let data = {
      oldPass: this.oldpass,
      newPass: this.newpass,
      confirm: this.confirmpass
    }

    let ID = this.user.ID.toString();

    this.apiService.update('auth/password', ID, data).subscribe({
      next: (res:any) => {
        this.messageService.show('success', 'OK', 'Password updated successfully!', 'bi-check-circle-fill');
        this.oldpass = '';
        this.newpass = '';
        this.confirmpass = '';
      },
      error: (err:any) => {
        this.messageService.show('danger', 'Error', err.error.error);
      }
    });
  }

}
