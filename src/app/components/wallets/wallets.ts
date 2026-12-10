import {ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import {CommonModule} from "@angular/common";
import {MessageService} from "../../services/message";

@Component({
  selector: 'app-wallets',
  imports: [CommonModule],
  templateUrl: './wallets.html',
  styleUrl: './wallets.css',
})
export class Wallets implements OnInit {

  wallets: any[] = [];

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef, private messageService: MessageService) {}

  ngOnInit(): void {
    this.getWallets();
  }

  getWallets(){
    this.apiService.selectAll('wallets').subscribe({
      next: (res: any) => {
      this.wallets = res
      this.cdr.detectChanges()

      this.wallets.forEach((wallet) => {
        this.apiService.select('wallets', wallet.id + '/balance').subscribe( {
          next: (res: any) => {
            wallet.balance = Number(res.balance)
            this.cdr.detectChanges()
          },
          error: (err)=> {
            this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill')
          }
        })
      })
    },
      error: (err) => {
        this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill')
      }
    })
  }
}
