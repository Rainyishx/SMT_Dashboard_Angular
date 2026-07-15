import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type GaugeStatus = 'good' | 'warning' | 'critical';

function toXY(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const s = toXY(cx, cy, r, startDeg);
  const e = toXY(cx, cy, r, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
}

const STATUS_COLORS: Record<GaugeStatus, string> = { good: '#22c55e', warning: '#f59e0b', critical: '#ef4444' };
const STATUS_LABELS: Record<GaugeStatus, string> = { good: 'GOOD', warning: 'WARNING', critical: 'CRITICAL' };
const STATUS_BG: Record<GaugeStatus, string> = {
  good: 'rgba(34,197,94,0.12)', warning: 'rgba(245,158,11,0.12)', critical: 'rgba(239,68,68,0.12)',
};

const GAP_START = -135;
const GAP_TOTAL = 270;
const TICK_POSITIONS = [0, 0.25, 0.5, 0.75, 1];
const TICK_LABELS = ['0', '25', '50', '75', '100'];

@Component({
  selector: 'app-tool-condition-gauge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tool-condition-gauge.component.html',
})
export class ToolConditionGaugeComponent {
  @Input() value!: number;
  @Input() status!: GaugeStatus;
  @Input() label?: string;
  @Input() compact = false;
  @Input() wearRate?: string;
  @Input() lastChanged?: string;
  @Input() estRemaining?: string;
  @Input() runCount?: number;

  readonly border = '#1a2d50';
  readonly textMuted = '#4a5578';

  get color() { return STATUS_COLORS[this.status]; }
  get statusLabel() { return STATUS_LABELS[this.status]; }
  get statusBg() { return STATUS_BG[this.status]; }

  get cx() { return this.compact ? 80 : 110; }
  get cy() { return this.compact ? 68 : 100; }
  get r()  { return this.compact ? 54 : 76; }
  get sw() { return this.compact ? 9 : 12; }
  get svgW() { return this.compact ? 160 : 220; }
  get svgH() { return this.compact ? 125 : 178; }

  get valFontSize() { return this.compact ? 22 : 30; }
  get subFontSize() { return this.compact ? 9 : 11; }
  get tickFontSize() { return this.compact ? 7 : 9; }
  get valOffsetY() { return this.compact ? 4 : 6; }
  get subOffsetY() { return this.compact ? 20 : 24; }

  get fillEnd() { return GAP_START + (this.value / 100) * GAP_TOTAL; }
  get filterId() { return `glow-${this.compact ? 'c' : 'f'}-${this.value}`; }

  get band1() { return arcPath(this.cx, this.cy, this.r, GAP_START, GAP_START + GAP_TOTAL * 0.45); }
  get band2() { return arcPath(this.cx, this.cy, this.r, GAP_START + GAP_TOTAL * 0.45, GAP_START + GAP_TOTAL * 0.75); }
  get band3() { return arcPath(this.cx, this.cy, this.r, GAP_START + GAP_TOTAL * 0.75, GAP_START + GAP_TOTAL); }
  get fillArc() { return arcPath(this.cx, this.cy, this.r, GAP_START, this.fillEnd); }

  get ticks() {
    return TICK_POSITIONS.map((frac, i) => {
      const angle = GAP_START + frac * GAP_TOTAL;
      const t1 = toXY(this.cx, this.cy, this.r - this.sw / 2 - 2, angle);
      const t2 = toXY(this.cx, this.cy, this.r + this.sw / 2 + 2, angle);
      const tl = toXY(this.cx, this.cy, this.r + this.sw / 2 + (this.compact ? 10 : 14), angle);
      return { t1, t2, tl, label: TICK_LABELS[i] };
    });
  }

  get hasInfo() {
    return !!(this.wearRate || this.lastChanged || this.estRemaining || this.runCount !== undefined);
  }
}
