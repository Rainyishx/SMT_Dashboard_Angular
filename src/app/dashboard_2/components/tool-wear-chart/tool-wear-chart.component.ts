import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxEchartsModule } from 'ngx-echarts';
import { LucideAngularModule, BarChart2 } from 'lucide-angular';
import type { EChartsOption } from 'echarts';
import { C } from '../../core/theme';
import { toolWearChartData, wearAnalysis } from '../../core/data';

const { thresholds, currentWearPct, wearRatePerHour, etaToFailHours } = wearAnalysis;
const FAIL_THRESHOLD = thresholds.failure;
const WARN_THRESHOLD = thresholds.warning;

@Component({
  selector: 'app-tool-wear-chart',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule, LucideAngularModule],
  templateUrl: './tool-wear-chart.component.html',
})
export class ToolWearChartComponent {
  @Output() openRulModal = new EventEmitter<void>();

  readonly C = C;
  readonly BarChart2Icon = BarChart2;

  readonly FAIL_THRESHOLD = FAIL_THRESHOLD;
  readonly WARN_THRESHOLD = WARN_THRESHOLD;
  readonly currentWearPct = currentWearPct;
  readonly toThreshold = FAIL_THRESHOLD - currentWearPct;
  readonly etaToFailHours = etaToFailHours;
  readonly wearRatePerHour = wearRatePerHour;

  readonly rangeButtons = ['1H', '6H', '12H', '24H'];
  activeRangeIdx = 1;

  private thinData = toolWearChartData.filter((_, i) => i % 2 === 0);
  private nowTime = this.thinData.find(d => d.actual === null)?.time;

  chartOption: EChartsOption = {
    backgroundColor: 'transparent',
    grid: { left: 42, right: 16, top: 16, bottom: 28 },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#0a1428',
      borderColor: C.border,
      borderWidth: 1,
      textStyle: { color: C.text, fontSize: 12 },
    },
    xAxis: {
      type: 'category',
      data: this.thinData.map(d => d.time),
      axisLine: { lineStyle: { color: C.border } },
      axisTick: { show: false },
      axisLabel: { color: C.textMuted, fontSize: 10, interval: 19 },
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.04)' } },
      axisLabel: { color: C.textMuted, fontSize: 10, formatter: '{value}%' },
    },
    series: [
      {
        name: 'Measured',
        type: 'line',
        data: this.thinData.map(d => d.actual),
        connectNulls: false,
        showSymbol: false,
        lineStyle: { color: C.blue, width: 2.5 },
        markLine: {
          symbol: 'none',
          silent: true,
          label: { formatter: '{b}', fontSize: 11 },
          data: [
            { yAxis: FAIL_THRESHOLD, lineStyle: { color: C.red, type: 'dashed' }, label: { color: C.red, formatter: 'Fail' } },
            { yAxis: WARN_THRESHOLD, lineStyle: { color: C.amber, type: 'dashed' }, label: { color: C.amber, formatter: 'Warn' } },
            ...(this.nowTime !== undefined
              ? [{ xAxis: this.nowTime, lineStyle: { color: 'rgba(255,255,255,0.15)', type: 'dashed' }, label: { color: C.textMuted, formatter: 'Now' } }]
              : []),
          ] as any,
        },
        markArea: {
          silent: true,
          data: [
            [{ yAxis: WARN_THRESHOLD, itemStyle: { color: 'rgba(245,158,11,0.06)' } }, { yAxis: FAIL_THRESHOLD }],
            [{ yAxis: FAIL_THRESHOLD, itemStyle: { color: 'rgba(239,68,68,0.06)' } }, { yAxis: 100 }],
          ] as any,
        },
      },
      {
        name: 'Predicted',
        type: 'line',
        data: this.thinData.map(d => d.predicted),
        connectNulls: false,
        showSymbol: false,
        lineStyle: { color: C.purple, width: 2, type: 'dashed' },
      },
    ],
  };
}
