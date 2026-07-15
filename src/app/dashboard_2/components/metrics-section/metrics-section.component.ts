import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, TrendingUp, TrendingDown, Minus, Clock } from 'lucide-angular';
import { C } from '../../core/theme';
import { machineParams, ToolCondition, ToolQuality, ToolRUL, TriStatus } from '../../core/data';
import { ToolConditionGaugeComponent } from '../tool-condition-gauge/tool-condition-gauge.component';

function triColor(s: TriStatus) {
  return s === 'good' ? C.green : s === 'warning' ? C.amber : C.red;
}

@Component({
  selector: 'app-metrics-section',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, ToolConditionGaugeComponent],
  templateUrl: './metrics-section.component.html',
})
export class MetricsSectionComponent {
  @Input() toolConditions: ToolCondition[] = [];

  readonly C = C;
  readonly TrendingUpIcon = TrendingUp;
  readonly TrendingDownIcon = TrendingDown;
  readonly MinusIcon = Minus;
  readonly ClockIcon = Clock;

  readonly machineParams = machineParams;
  readonly paramRows = [
    { label: 'Spindle Speed', ...machineParams.spindleSpeed },
    { label: 'Feed Rate',     ...machineParams.feedRate },
    { label: 'Temperature',   ...machineParams.temperature },
    { label: 'Coolant Flow',  ...machineParams.coolantFlow },
    { label: 'Cutting Force', ...machineParams.cuttingForce },
    { label: 'Vibration',     ...machineParams.vibration },
  ];

  paramPct(row: { value: number; nominal: number }) {
    return (row.value / row.nominal) * 100;
  }
  paramBarColor(row: { value: number; nominal: number }) {
    const pct = this.paramPct(row);
    return Math.abs(pct - 100) > 10 ? C.amber : C.green;
  }
  deltaColor(value: number) {
    return value === 0 ? C.textSec : value > 0 ? C.amber : C.green;
  }
  deltaIcon(value: number) {
    return value === 0 ? this.MinusIcon : value > 0 ? this.TrendingUpIcon : this.TrendingDownIcon;
  }

  qualityDetails(q: ToolQuality) {
    return [
      { label: 'QoP', ...q.qopScore },
      { label: 'Defect', ...q.defectRate },
      { label: 'Cpk', ...q.cpk },
      { label: 'Ra', ...q.surfaceRoughness },
    ];
  }
  qualityOverall(q: ToolQuality): TriStatus {
    const statuses = [q.qopScore.status, q.defectRate.status, q.cpk.status, q.surfaceRoughness.status];
    return statuses.includes('critical') ? 'critical' : statuses.includes('warning') ? 'warning' : 'good';
  }
  overallLabel(s: TriStatus) {
    return s === 'good' ? 'Normal' : s === 'warning' ? 'Warning' : 'Critical';
  }
  triColor = triColor;

  toolColor(tool: ToolCondition) {
    return tool.status === 'good' ? C.green : tool.status === 'warning' ? C.amber : C.red;
  }

  get tileFlex(): string {
    return this.toolConditions.length <= 2 ? '1 1 0' : '1 1 200px';
  }
}
