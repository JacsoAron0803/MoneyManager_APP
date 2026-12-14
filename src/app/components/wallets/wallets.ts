import {ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import {CommonModule} from "@angular/common";
import {MessageService} from "../../services/message";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-wallets',
  imports: [CommonModule, FormsModule],
  templateUrl: './wallets.html',
  styleUrl: './wallets.css',
})
export class Wallets implements OnInit {

  wallets: any[] = [];
  transactions: any[] = [];

  showForm = false;
  showDelete = false;
  showTransactions = false;

  editing = false;
  selectedWallet: any = null;

  data: any = {
    name: '',
    description: '',
    currency: 'HUF',
    opening_balance: 0
  };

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
  createWallet() {
    this.editing = false;
    this.selectedWallet = null;
    this.data = {
      name: '',
      description: '',
      currency: 'HUF',
      opening_balance: 0
    };
    this.showForm = true;
  }
  editWallet(wallet: any) {
    this.editing = true;
    this.selectedWallet = wallet;
    this.data = {
      name: wallet.name,
      description: wallet.description,
      currency: wallet.currency,
      opening_balance: wallet.opening_balance
    };
    this.showForm = true;
  }

  save() {
    if (this.data.name === '' || this.data.description === '' || this.data.currency === '') {
      this.messageService.show('danger', 'Error', 'Name, description and currency are required!', 'bi-x-circle-fill');
      return;
    }

    if (this.data.opening_balance === null || this.data.opening_balance === '') {
      this.messageService.show('danger', 'Error', 'The opening balance is required!', 'bi-x-circle-fill');
      return;
    }

    if (Number(this.data.opening_balance) < 0) {
      this.messageService.show('danger', 'Error', 'Balance cannot be negative!', 'bi-x-circle-fill');
      return;
    }

    this.data.opening_balance = Number(this.data.opening_balance);

    if (this.editing) {
      this.apiService.update('wallets', this.selectedWallet.id, this.data).subscribe({
        next: () => {
          this.messageService.show('success', 'Success', 'Wallet updated!', 'bi-check-circle-fill');
          this.showForm = false;
          this.getWallets();
        },
        error: (err) => {
          this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill');
        }
      });
    } else {
      this.apiService.insert('wallets', this.data).subscribe({
        next: () => {
          this.messageService.show('success', 'Success', 'Wallet created!', 'bi-check-circle-fill')
          this.showForm = false
          this.getWallets()
        },
        error: (err) => {
          this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill')
        }
      });
    }
  }
  openDelete(wallet: any) {
    this.selectedWallet = wallet
    this.showDelete = true
  }

  deleteWallet() {
    this.apiService.delete('wallets', this.selectedWallet.id).subscribe({
      next: () => {
        this.messageService.show('success', 'Success', 'Wallet deleted!', 'bi-check-circle-fill')
        this.showDelete = false
        this.getWallets()
      },
      error: (err) => {
        this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill')
        this.showDelete = false;
      }
    });
  }
  openTransactions(wallet: any) {
    this.selectedWallet = wallet;
    this.transactions = [];
    this.showTransactions = true;

    this.apiService.selectAll('transactions').subscribe({
      next: (res: any) => {
        const list = Array.isArray(res) ? res : [];


        for (let i = 0; i < list.length; i++) {
          if (list[i].wallet_id === wallet.id) {
            this.transactions.push(list[i]);
          }
        }

        this.transactions.reverse();
        this.cdr.detectChanges();
      },
      error: (err) => {

        if (err.status !== 404) {
          this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill');
        }
        this.cdr.detectChanges();
      }
    });
  }

  closeAll() {
    this.showForm = false;
    this.showDelete = false;
    this.showTransactions = false;
  }
}
