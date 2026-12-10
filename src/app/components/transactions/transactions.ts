import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import {CommonModule} from '@angular/common';
import {ChangeDetectorRef} from "@angular/core";
import {MessageService} from "../../services/message";

@Component({
  selector: 'app-transactions',
  imports: [CommonModule],
  templateUrl: './transactions.html',
  styleUrl: './transactions.css',
})
export class Transactions implements OnInit {

  transactions: any[] = [];

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef, private messageService: MessageService) {}

  ngOnInit(): void {
    this.getTransactions();
  }

  getTransactions() {
  this.apiService.selectAll('transactions').subscribe({
    next: (res: any) => {
      const list = Array.isArray(res) ? res : []
      this.transactions = list.slice(-10).reverse()
      this.cdr.detectChanges()
    },
    error: (err) => {
      this.messageService.show('danger', 'Error', err.error.error, 'bi-x-circle-fill')
    }
  });
}
}
