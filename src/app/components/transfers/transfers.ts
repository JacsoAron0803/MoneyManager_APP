import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-transfers',
  imports: [CommonModule, FormsModule],
  templateUrl: './transfers.html',
  styleUrl: './transfers.css',
})
export class Transfers implements OnInit {

  transfers: any[] = [];
  wallets: any[] = [];
  showForm = false;
  data: any = {};

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.getTransfers();
    this.getWallets();
  }

  getTransfers() {
    this.apiService.selectAll('transfers').subscribe({
      next: (res: any) => {
        this.transfers = res;
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err)
    });
  }

  getWallets() {
    this.apiService.selectAll('wallets').subscribe({
      next: (res: any) => {
        this.wallets = res;
      },
      error: (err) => alert(err.error.error)
    });
  }

  newTransfer() {
    this.data = {
      source_wallet_id: '',
      destination_wallet_id: '',
      sent_amount: '',
      received_amount: '',
      transfer_date: new Date().toISOString().substring(0, 10),
      note: ''
    };

    this.showForm = true;
  }

  save() {

    if (!this.data.source_wallet_id || !this.data.destination_wallet_id ||
        !this.data.sent_amount || !this.data.received_amount || !this.data.transfer_date) {
      alert('Fill in all fields!');
      return;
    }

    if (this.data.source_wallet_id == this.data.destination_wallet_id) {
      alert('Choose different wallets!');
      return;
    }

    if (Number(this.data.sent_amount) <= 0 || Number(this.data.received_amount) <= 0) {
      alert('Amount must be greater than 0!');
      return;
    }

    let transfer = {
      sourceWalletId: this.data.source_wallet_id,
      destinationWalletId: this.data.destination_wallet_id,
      sentAmount: Number(this.data.sent_amount),
      receivedAmount: Number(this.data.received_amount),
      transferDate: this.data.transfer_date,
      note: this.data.note
    };

    this.apiService.insert('transfers', transfer).subscribe({
      next: () => {
        alert('Transfer created!');
        this.showForm = false;
        this.getTransfers();
      },
      error: (err) => alert(err.error.error)
    });
  }

  deleteTransfer(item: any) {

    if (confirm('Are you sure you want to delete this transfer?')) {

      this.apiService.delete('transfers', item.id).subscribe({
        next: () => {
          this.transfers = this.transfers.filter(transfer => transfer.id != item.id);
          alert('Transfer deleted!');
        },
        error: (err) => alert(err.error.error)
      });

    }
  }

  getWalletName(id: number) {

    for (let i = 0; i < this.wallets.length; i++) {
      if (this.wallets[i].id == id) {
        return this.wallets[i].name;
      }
    }

    return '';
  }

}
