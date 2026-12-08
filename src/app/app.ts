/*
* File: app.ts
* Author: Kazi Máté Benjámin
* Copyright: 2026, Kazi Máté Benjámin
* Group: Szoft II-E
* Date: 2026-12-08
* Github: https://github.com/kadraen/
* Licenc: MIT
*/

import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface Menupont {
  felirat: string;
  utvonal: string;
}

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly menupontok: readonly Menupont[] = [
    { felirat: 'Főoldal', utvonal: '/' },
    { felirat: 'Toplista', utvonal: '/toplista' },
    { felirat: 'Névjegy', utvonal: '/nevjegy' },
  ];

  protected readonly menuNyitva = signal(false);

  protected menuValtas(): void {
    this.menuNyitva.update((nyitva) => !nyitva);
  }

  protected menuBezar(): void {
    this.menuNyitva.set(false);
  }
}
