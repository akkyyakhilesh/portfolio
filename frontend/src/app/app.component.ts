import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <ng-container *ngIf="!isAdmin">
      <app-navbar />
    </ng-container>
    <main class="main-content">
      <router-outlet />
    </main>
    <ng-container *ngIf="!isAdmin">
      <app-footer />
    </ng-container>
  `,
  styles: [`
    .main-content { min-height: 100vh; }
  `]
})
export class AppComponent {
  isAdmin = false;

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe((e: any) => {
      this.isAdmin = (e.url as string).startsWith('/admin');
    });
  }
}
