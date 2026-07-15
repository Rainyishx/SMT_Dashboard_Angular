import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Settings, AlertTriangle } from 'lucide-angular';
import { C } from '../../core/theme';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './header.component.html',
})
export class HeaderComponent implements OnInit, OnDestroy {
  readonly C = C;
  readonly SettingsIcon = Settings;
  readonly AlertTriangleIcon = AlertTriangle;

  time = new Date();
  private intervalId?: ReturnType<typeof setInterval>;

  logoSrc = 'assets/img/SMT_logo.png';

  ngOnInit(): void {
    this.intervalId = setInterval(() => (this.time = new Date()), 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  get timeStr(): string {
    return this.time.toLocaleTimeString('en-US', {
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
  }

  get dateStr(): string {
    return this.time.toLocaleDateString('en-US', {
      weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
    });
  }
}
