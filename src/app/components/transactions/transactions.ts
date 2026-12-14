import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import {CommonModule} from '@angular/common';
import {FormsModule} from "@angular/forms";
import moment from 'moment';
import {ChangeDetectorRef} from "@angular/core";
import {MessageService} from "../../services/message";

@Component({
  selector: 'app-transactions',
  imports: [CommonModule, FormsModule],
  templateUrl: './transactions.html',
  styleUrl: './transactions.css',
})
export class Transactions implements OnInit {

  transactions: any[] = [];
  wallets: any[] = [];
  categories: any[] = [];

  // szurok
  search = '';
  type = '';
  walletId = '';
  categoryId = '';
  startDate = '';
  endDate = '';

  sort = 'transaction_date';
  order = 'desc';

  showForm = false;
  showDelete = false;
  editing = false;
  selectedTransaction: any = null;

  data: any = {
    type: 'expense',
    wallet_id: '',
    category_id: '',
    amount: '',
    transaction_date: '',
    note: ''
  };

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef, private messageService: MessageService) {}

  ngOnInit(): void {
    this.getWallets();
    this.getCategories();
    this.getTransactions();
  }

  getTransactions() {
    let query = '?sort=' + this.sort + '&order=' + this.order
      + '&search=' + encodeURIComponent(this.search)
      + '&type=' + this.type
      + '&wallet_id=' + this.walletId
      + '&category_id=' + this.categoryId
      + '&start_date=' + this.startDate
      + '&end_date=' + this.endDate;
  this.apiService.selectAll('transactions' + query).subscribe({
    next: (res: any) => {
      this.transactions = Array.isArray(res) ? res : []
      this.cdr.detectChanges()
    },
    error: (err) => {
      this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill')
    }
  });
  
}
getCategories() {
    this.apiService.selectAll('categories').subscribe({
      next: (res: any) => {
        this.categories = res;
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.status !== 404) {
          this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill');
        }
      }
    });
  }

  getWallets() {
    this.apiService.selectAll('wallets').subscribe({
      next: (res: any) => {
        this.wallets = res;
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.status !== 404) {
          this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill');
        }
      }
    });
  }

  filter() {
    if (this.startDate !== '' && this.endDate !== '' && moment(this.startDate).isAfter(this.endDate)) {
      this.messageService.show('danger', 'Error', 'The start date cannot be after the end date!', 'bi-x-circle-fill');
      return;
    }

    this.getTransactions();
  }

  resetFilter() {
    this.search = '';
    this.type = '';
    this.walletId = '';
    this.categoryId = '';
    this.startDate = '';
    this.endDate = '';
    this.getTransactions();
  }

  sortBy(column: string) {
    if (this.sort === column && this.order === 'asc') {
      this.order = 'desc';
    } else {
      this.order = 'asc';
    }
    this.sort = column;

    this.getTransactions();
  }

  formatDate(date: any) {
    return moment(date).format('YYYY-MM-DD');
  }

  getWalletName(id: number) {
    for (let i = 0; i < this.wallets.length; i++) {
      if (this.wallets[i].id === id) {
        return this.wallets[i].name;
      }
    }
    return '';
  }

  getCategoryName(id: number) {
    for (let i = 0; i < this.categories.length; i++) {
      if (this.categories[i].id === id) {
        return this.categories[i].name;
      }
    }
    return '';
  }

  formCategories() {
    const list = [];
    for (let i = 0; i < this.categories.length; i++) {
      if (this.categories[i].type === this.data.type) {
        list.push(this.categories[i]);
      }
    }
    return list;
  }

  typeChanged() {
    this.data.category_id = '';
  }

  createTransaction() {
    this.editing = false;
    this.selectedTransaction = null;
    this.data = {
      type: 'expense',
      wallet_id: '',
      category_id: '',
      amount: '',
      transaction_date: moment().format('YYYY-MM-DD'),
      note: ''
    };
    this.showForm = true;
  }

  editTransaction(transaction: any) {
    this.editing = true;
    this.selectedTransaction = transaction;
    this.data = {
      type: transaction.type,
      wallet_id: transaction.wallet_id,
      category_id: transaction.category_id,
      amount: transaction.amount,
      transaction_date: moment(transaction.transaction_date).format('YYYY-MM-DD'),
      note: transaction.note
    };
    this.showForm = true;
  }

  save() {
    if (this.data.wallet_id === '' || this.data.category_id === '' || this.data.transaction_date === '' || this.data.note === '') {
      this.messageService.show('danger', 'Error', 'Please fill in all fields!', 'bi-x-circle-fill');
      return;
    }

    if (Number(this.data.amount) <= 0) {
      this.messageService.show('danger', 'Error', 'The amount must be greater than 0!', 'bi-x-circle-fill');
      return;
    }

    this.data.amount = Number(this.data.amount);

    if (this.editing) {
      this.apiService.update('transactions', this.selectedTransaction.id, this.data).subscribe({
        next: () => {
          this.messageService.show('success', 'Success', 'Transaction updated!', 'bi-check-circle-fill');
          this.showForm = false;
          this.getTransactions();
        },
        error: (err) => {
          this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill');
        }
      });
    } else {
      this.apiService.insert('transactions', this.data).subscribe({
        next: () => {
          this.messageService.show('success', 'Success', 'Transaction created!', 'bi-check-circle-fill');
          this.showForm = false;
          this.getTransactions();
        },
        error: (err) => {
          this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill');
        }
      });
    }
  }

  openDelete(transaction: any) {
    this.selectedTransaction = transaction;
    this.showDelete = true;
  }

  deleteTransaction() {
    this.apiService.delete('transactions', this.selectedTransaction.id).subscribe({
      next: () => {
        this.messageService.show('success', 'Success', 'Transaction deleted!', 'bi-check-circle-fill');
        this.showDelete = false;
        this.getTransactions();
      },
      error: (err) => {
        this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill');
        this.showDelete = false;
      }
    });
  }

  closeAll() {
    this.showForm = false;
    this.showDelete = false;
  }

}
