import { Component, inject, Signal } from '@angular/core';
import { ROUTER_OUTLET_DATA, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})

export class Home {
  appTitle = inject(ROUTER_OUTLET_DATA) as Signal<{name: string}>;
}
