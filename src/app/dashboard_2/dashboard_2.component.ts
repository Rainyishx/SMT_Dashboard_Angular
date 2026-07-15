import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { MetricsSectionComponent } from './components/metrics-section/metrics-section.component';
import { ToolWearChartComponent } from './components/tool-wear-chart/tool-wear-chart.component';
import { SensorGridComponent } from './components/sensor-grid/sensor-grid.component';
import { RulModalComponent } from './components/rul-modal/rul-modal.component';
import { toolConditions } from './core/data';

@Component({
  selector: 'app-dashboard_2',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    MetricsSectionComponent,
    ToolWearChartComponent,
    SensorGridComponent,
    RulModalComponent,
  ],
  templateUrl: './dashboard_2.component.html',
})
export class Dashboard2Component {
  showRULModal = false;
  readonly toolConditions = toolConditions;

  openRulModal() { this.showRULModal = true; }
  closeRulModal() { this.showRULModal = false; }
}
