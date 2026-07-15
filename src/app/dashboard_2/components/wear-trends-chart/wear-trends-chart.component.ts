import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxEchartsModule } from 'ngx-echarts';
import type { EChartsOption } from 'echarts';
import { C } from '../../core/theme';

const RUN_CONFIGS = [
  { id: 1,  failureTime: 7,  color: '#60a5fa', dashed: false },
  { id: 2,  failureTime: 19, color: '#22d3ee', dashed: true },
  { id: 3,  failureTime: 23, color: '#34d399', dashed: false },
  { id: 4,  failureTime: 26, color: '#4ade80', dashed: true },
  { id: 5,  failureTime: 28, color: '#a3e635', dashed: false },
  { id: 6,  failureTime: 30, color: '#facc15', dashed: true },
  { id: 7,  failureTime: 34, color: '#fbbf24', dashed: false },
  { id: 8,  failureTime: 39, color: '#fb923c', dashed: true },
  { id: 9,  failureTime: 46, color: '#f97316', dashed: true },
  { id: 10, failureTime: 60, color: '#ef9a4a', dashed: false },
];

const MTTF = 31.2;
const FAILURE_THRESHOLD = 0.8;

function getWear(t: number, failureTime: number, runId: number): number | null {
  if (t > failureTime) return null;
  const base = FAILURE_THRESHOLD * Math.pow(t / failureTime, 1.3);
  const noise = 0.018 * Math.sin(t * 0.9 + runId * 2.1);
  return Math.max(0, parseFloat((base + noise).toFixed(3)));
}

const TIME_POINTS = Array.from({ length: 61 }, (_, i) => i);

@Component({
  selector: 'app-wear-trends-chart',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule],
  templateUrl: './wear-trends-chart.component.html',
})
export class WearTrendsChartComponent {
  readonly C = C;
  readonly RUN_CONFIGS = RUN_CONFIGS;
  readonly MTTF = MTTF;

  chartOption: EChartsOption = {
    backgroundColor: 'transparent',
    grid: { left: 50, right: 16, top: 24, bottom: 40 },
    tooltip: {
      trigger: 'axis',
      backgroundColor: C.panel,
      borderColor: C.border,
      textStyle: { color: C.text, fontSize: 12 },
      formatter: (params: any) => {
        const label = `Time: <strong>${params[0]?.axisValue}h</strong>`;
        const rows = params
          .filter((p: any) => p.value != null)
          .map((p: any) => `<div style="color:${p.color}">${p.seriesName}: ${Number(p.value).toFixed(3)} mm</div>`)
          .join('');
        return `<div style="margin-bottom:4px;">${label}</div>${rows}`;
      },
    },
    xAxis: {
      type: 'value',
      min: 0,
      max: 64,
      interval: 10,
      name: 'Time (Hours)',
      nameLocation: 'middle',
      nameGap: 24,
      nameTextStyle: { color: C.textMuted, fontSize: 11 },
      axisLabel: { color: C.textSec, fontSize: 11 },
      axisLine: { show: false },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 1.0,
      interval: 0.2,
      name: 'Tool Wear (mm)',
      nameLocation: 'middle',
      nameGap: 40,
      nameTextStyle: { color: C.textMuted, fontSize: 11 },
      axisLabel: { color: C.textSec, fontSize: 11, formatter: (v: number) => v.toFixed(1) },
      axisLine: { show: false },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    },
    series: RUN_CONFIGS.map(run => ({
      name: `Run ${run.id} (${run.failureTime}h)`,
      type: 'line',
      data: TIME_POINTS.map(t => [t, getWear(t, run.failureTime, run.id)]),
      connectNulls: false,
      showSymbol: false,
      lineStyle: { color: run.color, width: 1.8, type: run.dashed ? 'dashed' : 'solid' },
      markLine:
        run.id === 1
          ? {
              symbol: 'none',
              silent: true,
              lineStyle: { color: C.red, type: 'dashed', width: 1.5 },
              label: { color: C.red, fontSize: 11 },
              data: [
                { yAxis: FAILURE_THRESHOLD, name: 'Failure threshold (0.8 mm)' },
                { xAxis: MTTF, name: 'MTTF 31.2h', lineStyle: { color: C.blue }, label: { color: C.blue } },
              ] as any,
            }
          : undefined,
    })) as any,
  };
}
