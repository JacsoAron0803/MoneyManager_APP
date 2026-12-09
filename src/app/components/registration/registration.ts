import { Component } from '@angular/core';
import { MessageService } from '../../services/message';
import { User } from '../../interfaces/user.interface';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-registration',
  imports: [FormsModule, RouterLink],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {

  newUser: User = {
  ID: 0,
  name: '',
  email: '',
  password: '',
  confirm: '',
  role: 'user'
}

  constructor(
    private messageService: MessageService,
    private apiService: ApiService,
    private router: Router
  ){}

  registration(){
    this.apiService.register(this.newUser).subscribe({

      // ha sikeres a regisztráció
      next: (res:any) => {
        this.messageService.show('success', 'OK', res.message, 'bi-check-circle-fill');
        this.router.navigate(['login']);
      },

      // ha hiba van a regisztráció közben
      error: (err) => {
        this.messageService.show('danger','Error', err.error.error,'bi-x-circle-fill');
      }

    })
  }
}