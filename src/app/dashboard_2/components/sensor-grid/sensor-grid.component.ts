import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxEchartsModule } from 'ngx-echarts';
import { LucideAngularModule, Activity, Thermometer, Waves, ZapOff } from 'lucide-angular';
import type { EChartsOption } from 'echarts';
import { C } from '../../core/theme';
import { allToolSensorData, SensorChannel, ToolSensorData } from '../../core/data';

type ViewMode = 'wave' | 'fft';

const STATUS_DOT: Record<string, string> = { good: C.green, warning: C.amber, critical: C.red };
const CHANNEL_ICONS: Record<string, any> = { x: Activity, y: Waves, z: ZapOff, temp: Thermometer };
const CHANNEL_ORDER: Array<'x' | 'y' | 'z' | 'temp'> = ['x', 'y', 'z', 'temp'];

function waveOption(channel: SensorChannel): EChartsOption {
  const data = channel.waveform.filter((_, i) => i % 2 === 0);
  return {
    animation: false,
    backgroundColor: 'transparent',
    grid: { left: 34, right: 8, top: 8, bottom: 20 },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#0a1428',
      borderColor: C.border,
      textStyle: { color: channel.color, fontSize: 11 },
      formatter: (p: any) => `${p[0].axisValue} ms<br/>${Number(p[0].value).toFixed(4)} ${channel.unit}`,
    },
    xAxis: {
      type: 'category',
      data: data.map(d => d.t),
      axisLabel: { color: C.textMuted, fontSize: 8 },
      axisLine: { lineStyle: { color: C.border } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: C.textMuted, fontSize: 8, formatter: (v: number) => v.toFixed(1) },
      axisLine: { lineStyle: { color: C.border } },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.04)' } },
    },
    series: [{
      type: 'line',
      data: data.map(d => d.v),
      showSymbol: false,
      lineStyle: { color: channel.color, width: 1.3 },
    }],
  };
}

function fftOption(channel: SensorChannel): EChartsOption {
  const data = channel.fft;
  return {
    animation: false,
    backgroundColor: 'transparent',
    grid: { left: 34, right: 8, top: 8, bottom: 20 },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#0a1428',
      borderColor: C.border,
      textStyle: { color: channel.color, fontSize: 11 },
      formatter: (p: any) => `${p[0].axisValue} Hz<br/>${Number(p[0].value).toFixed(1)} dB`,
    },
    xAxis: {
      type: 'category',
      data: data.map(d => d.freq),
      axisLabel: { color: C.textMuted, fontSize: 8 },
      axisLine: { lineStyle: { color: C.border } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: C.textMuted, fontSize: 8, formatter: (v: number) => v.toFixed(0) },
      axisLine: { lineStyle: { color: C.border } },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.04)' } },
    },
    series: [{
      type: 'bar',
      data: data.map(d => d.mag),
      itemStyle: { color: channel.color, opacity: 0.75 },
    }],
  };
}

@Component({
  selector: 'app-sensor-grid',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule, LucideAngularModule],
  templateUrl: './sensor-grid.component.html',
})
export class SensorGridComponent {
  readonly C = C;
  readonly CHANNEL_ORDER = CHANNEL_ORDER;
  readonly CHANNEL_ICONS = CHANNEL_ICONS;
  readonly STATUS_DOT = STATUS_DOT;
  readonly allToolSensorData = allToolSensorData;

  activeToolIdx = 0;
  viewMode: ViewMode = 'wave';

  get toolData(): ToolSensorData {
    return this.allToolSensorData[this.activeToolIdx];
  }

  setTool(idx: number) { this.activeToolIdx = idx; }
  setViewMode(v: ViewMode) { this.viewMode = v; }

  chartOptionFor(channel: SensorChannel): EChartsOption {
    return this.viewMode === 'wave' ? waveOption(channel) : fftOption(channel);
  }

  statColumns(channel: SensorChannel, isTemp: boolean) {
    const cols = [
      { label: 'RMS', value: channel.rms.toFixed(isTemp ? 2 : 3) },
      { label: 'Peak', value: channel.peak.toFixed(isTemp ? 2 : 3) },
    ];
    if (!isTemp) cols.push({ label: 'Dom', value: `${channel.dominantFreq}Hz` });
    return cols;
  }
}
