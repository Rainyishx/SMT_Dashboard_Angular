import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxEchartsModule } from 'ngx-echarts';
import { LucideAngularModule, X, BarChart2 } from 'lucide-angular';
import type { EChartsOption } from 'echarts';
import { C } from '../../core/theme';
import { rulDistributionData, rulSummaryStats, rulToolChangeCount } from '../../core/data';
import { WearTrendsChartComponent } from '../wear-trends-chart/wear-trends-chart.component';

@Component({
  selector: 'app-rul-modal',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule, LucideAngularModule, WearTrendsChartComponent],
  templateUrl: './rul-modal.component.html',
})
export class RulModalComponent {
  @Input() open = false;
  @Output() closed = new EventEmitter<void>();

  readonly C = C;
  readonly XIcon = X;
  readonly BarChart2Icon = BarChart2;
  readonly rulSummaryStats = rulSummaryStats;
  readonly rulToolChangeCount = rulToolChangeCount;

  private maxCount = Math.max(...rulDistributionData.map(d => d.count));

  chartOption: EChartsOption = {
    backgroundColor: 'transparent',
    grid: { left: 46, right: 8, top: 16, bottom: 28 },
    tooltip: {
      trigger: 'axis',
      backgroundColor: C.panel,
      borderColor: C.border,
      textStyle: { color: C.blue, fontSize: 13 },
      formatter: (p: any) => {
        const d = p[0];
        return `<div style="color:${C.textSec};font-size:12px;margin-bottom:4px;">RUL Range: <strong style="color:${C.text}">${d.axisValue}</strong></div>${d.value} failure events`;
      },
    },
    xAxis: {
      type: 'category',
      data: rulDistributionData.map(d => d.range),
      axisLabel: { color: C.textSec, fontSize: 11 },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      name: 'Events',
      nameTextStyle: { color: C.textMuted, fontSize: 11 },
      axisLabel: { color: C.textSec, fontSize: 11 },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    },
    series: [{
      type: 'bar',
      data: rulDistributionData.map(d => ({
        value: d.count,
        itemStyle: {
          color: d.count === this.maxCount
            ? C.blue
            : (d.range.startsWith('0') || d.range.startsWith('5'))
              ? C.amber
              : 'rgba(59,130,246,0.45)',
          borderRadius: [4, 4, 0, 0],
        },
      })),
      markLine: {
        symbol: 'none',
        silent: true,
        lineStyle: { color: C.blue, type: 'dashed' },
        label: { color: C.blue, fontSize: 11, formatter: 'Median' },
        data: [{ xAxis: '20–30h' }] as any,
      },
    }],
  };

  close() { this.closed.emit(); }
}
