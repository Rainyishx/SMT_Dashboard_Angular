import { Component, OnInit, OnDestroy, ChangeDetectorRef, NgZone } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { DatePipe } from '@angular/common';
import { VibrationService, PredictionMessage, RawDataPoint, FFTData } from '../vibration.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard_new1.component.html',
  styleUrls: ['./dashboard.component.scss'],
  providers: [DatePipe]
})
export class DashboardComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  // Machine Info
  machineName: string = 'CNC Milling Machine #1';
  machinePhoto: string = 'assets/img/NXV1020A.png';

  // Components RUL Data (T1, T23) - values will be updated from WebSocket
  components = [
    { id: 'T1', name: 'Tool 1', rul: 0, status: 'pending' },
    { id: 'T23', name: 'Tool 23', rul: 0, status: 'pending' }
  ];

  // Water gauge properties
  gaugeSize: number = 110;
  waveOffset: number = 0;
  private animationId?: number;

  // Machine Status - will be updated from WebSocket or JSON file
  machineStatus = {
    rpm: 0,
    feedRate: 0,
    toolNo: '-',
    toolName: '-'
  };

  // Sensor Data Tabs
  activeSensorTab: string = 'realtime';
  realtimeDataType: string = 'raw'; // 'raw' or 'fft' for Real-Time Signals tab

  // Vibration Data for Real-time Tab
  vibrationData = {
    x: [] as number[],
    y: [] as number[],
    z: [] as number[]
  };

  // Dynamic Y-axis range for vibration charts
  vibrationRange = {
    x: { min: -0.1, max: 0.1 },
    y: { min: -0.1, max: 0.1 },
    z: { min: -0.1, max: 0.1 }
  };

  // AE Sensor Data
  aeRawData = {
    sensor1: [] as number[]
  };

  // FFT Data for X, Y, Z axes
  fftData = {
    x: { frequencies: [] as number[], magnitudes: [] as number[] },
    y: { frequencies: [] as number[], magnitudes: [] as number[] },
    z: { frequencies: [] as number[], magnitudes: [] as number[] }
  };

  // Dynamic Y-axis range for FFT charts
  fftRange = {
    x: { min: 0, max: 1 },
    y: { min: 0, max: 1 },
    z: { min: 0, max: 1 }
  };

  // Dynamic Y-axis range for AE sensor
  aeRange = { min: 0, max: 0.05 };

  // Data source status
  isConnected: boolean = false;
  dataSource: 'json' | 'websocket' | 'none' = 'none';

  constructor(
    public datepipe: DatePipe,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone,
    private http: HttpClient,
    private vibrationService: VibrationService
  ) {}

  ngOnInit(): void {
    this.animateWave();
    // First load data from JSON file
    this.loadDataFromJson();
    // Then subscribe to WebSocket for real-time updates
    this.subscribeToWebSocket();
  }

  /**
   * Load initial data from JSON file (development/test mode)
   * Only loads CNC_01_T1 data, CNC_01_T23 will come from WebSocket
   */
  private loadDataFromJson(): void {
    this.http.get<PredictionMessage>('assets/data/output_websocket2.json')
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: PredictionMessage) => {
          console.log('Loaded T1 data from JSON file');
          this.dataSource = 'json';
          this.handleWebSocketMessage(data);
        },
        error: (error) => {
          console.warn('Failed to load JSON file:', error);
        }
      });
  }

  /**
   * Subscribe to WebSocket data stream
   * Handles both CNC_01_T1 and CNC_01_T23 prediction messages
   */
  private subscribeToWebSocket(): void {
    this.vibrationService.vibdatamessages
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (message: PredictionMessage) => {
          console.log(`Received WebSocket data for asset: ${message.asset_id}`);
          this.dataSource = 'websocket';
          this.isConnected = true;
          this.handleWebSocketMessage(message);
        },
        error: (error) => {
          console.error('WebSocket error:', error);
          this.isConnected = false;
          // Keep using JSON data if WebSocket fails
          if (this.dataSource === 'none') {
            this.loadDataFromJson();
          }
        },
        complete: () => {
          console.log('WebSocket connection closed');
          this.isConnected = false;
        }
      });
  }

  /**
   * Handle incoming data (from WebSocket or JSON file) and update UI
   */
  private handleWebSocketMessage(message: PredictionMessage): void {
    if (message.type !== 'prediction.result') {
      return;
    }

    // Get all components data
    const messageComponents = message.data.result.components;

    // Update water gauge data based on asset_id
    // Map asset_id to component id: CNC_01_T1 -> T1, CNC_01_T23 -> T23
    this.updateWaterGaugeFromAsset(message.asset_id, messageComponents);

    // Get the first component data for other updates (sensor data, machine status)
    const componentKey = Object.keys(messageComponents)[0];
    const componentData = messageComponents[componentKey];

    if (!componentData) {
      return;
    }

    // Update Machine Status from PLC data
    const plc = componentData.context?.plc;
    if (plc) {
      this.machineStatus = {
        rpm: plc.SpindleRPM || 0,
        feedRate: plc.Feedrate || 0,
        toolNo: plc.ToolNo?.toString() || '-',
        toolName: plc.ToolName || '-'
      };
    }

    // Update Vibration and AE sensor data from raw_data
    const rawData = componentData.raw_data;
    if (rawData && rawData.length > 0) {
      this.updateSensorData(rawData);
    }

    // Update FFT data from fft_data
    const fftData = componentData.fft_data;
    if (fftData) {
      this.updateFFTData(fftData);
    }

    // Trigger change detection
    this.ngZone.run(() => {
      this.cdr.detectChanges();
    });
  }

  /**
   * Update water gauge data based on asset_id
   * Maps asset_id to component: CNC_01_T1 -> T1, CNC_01_T23 -> T23
   */
  private updateWaterGaugeFromAsset(assetId: string, messageComponents: any): void {
    // Determine which component to update based on asset_id
    let targetComponentId: string | null = null;

    if (assetId === 'CNC_01_T1') {
      targetComponentId = 'T1';
    } else if (assetId === 'CNC_01_T23') {
      targetComponentId = 'T23';
    }

    if (!targetComponentId) {
      return;
    }

    // Get the component data from the message
    const componentData = messageComponents[assetId];
    if (!componentData) {
      return;
    }

    // Get health_indicator and update the corresponding component
    const healthIndicator = componentData.health_indicator;
    if (healthIndicator !== undefined && healthIndicator !== null) {
      const componentIndex = this.components.findIndex(c => c.id === targetComponentId);
      if (componentIndex !== -1) {
        // Update the rul value with health_indicator
        this.components[componentIndex].rul = Math.round(healthIndicator);

        // Update status based on health_indicator value
        if (healthIndicator >= 70) {
          this.components[componentIndex].status = 'good';
        } else if (healthIndicator >= 40) {
          this.components[componentIndex].status = 'warning';
        } else {
          this.components[componentIndex].status = 'critical';
        }

        console.log(`Updated ${targetComponentId} water gauge: health_indicator = ${healthIndicator}%`);
      }
    }
  }

  /**
   * Update vibration and AE sensor data arrays
   */
  private updateSensorData(rawData: RawDataPoint[]): void {
    // Clear previous data
    this.vibrationData.x = [];
    this.vibrationData.y = [];
    this.vibrationData.z = [];
    this.aeRawData.sensor1 = [];

    // Extract data from raw_data array
    rawData.forEach(point => {
      this.vibrationData.x.push(point['Vibration_x (g)']);
      this.vibrationData.y.push(point['Vibration_y (g)']);
      this.vibrationData.z.push(point['Vibration_z (g)']);
      this.aeRawData.sensor1.push(point['AE sensor (V)']);
    });

    // Calculate dynamic Y-axis ranges
    this.calculateVibrationRanges();
    this.calculateAERange();
  }

  /**
   * Calculate dynamic Y-axis range for vibration data
   */
  private calculateVibrationRanges(): void {
    ['x', 'y', 'z'].forEach(axis => {
      const data = this.vibrationData[axis as 'x' | 'y' | 'z'];
      if (data.length > 0) {
        const min = Math.min(...data);
        const max = Math.max(...data);
        // Add 10% padding to the range
        const padding = (max - min) * 0.1 || 0.01;
        this.vibrationRange[axis as 'x' | 'y' | 'z'] = {
          min: min - padding,
          max: max + padding
        };
      }
    });
  }

  /**
   * Calculate dynamic Y-axis range for AE sensor data
   */
  private calculateAERange(): void {
    const data = this.aeRawData.sensor1;
    if (data.length > 0) {
      const min = Math.min(...data);
      const max = Math.max(...data);
      // Add 10% padding to the range
      const padding = (max - min) * 0.1 || 0.001;
      this.aeRange = {
        min: min - padding,
        max: max + padding
      };
    }
  }

  /**
   * Update FFT data from fft_data in JSON/WebSocket message
   */
  private updateFFTData(fftData: FFTData): void {
    // Update X axis FFT data
    if (fftData.X) {
      this.fftData.x = {
        frequencies: fftData.X.frequencies || [],
        magnitudes: fftData.X.magnitudes || []
      };
    }

    // Update Y axis FFT data
    if (fftData.Y) {
      this.fftData.y = {
        frequencies: fftData.Y.frequencies || [],
        magnitudes: fftData.Y.magnitudes || []
      };
    }

    // Update Z axis FFT data
    if (fftData.Z) {
      this.fftData.z = {
        frequencies: fftData.Z.frequencies || [],
        magnitudes: fftData.Z.magnitudes || []
      };
    }

    // Calculate dynamic Y-axis ranges for FFT
    this.calculateFFTRanges();
  }

  /**
   * Calculate dynamic Y-axis range for FFT data
   */
  private calculateFFTRanges(): void {
    ['x', 'y', 'z'].forEach(axis => {
      const data = this.fftData[axis as 'x' | 'y' | 'z'].magnitudes;
      if (data.length > 0) {
        const min = 0; // FFT magnitudes start from 0
        const max = Math.max(...data);
        // Add 10% padding to the top
        const padding = max * 0.1 || 1;
        this.fftRange[axis as 'x' | 'y' | 'z'] = {
          min: min,
          max: max + padding
        };
      }
    });
  }

  // Get RUL color based on value
  getRulColor(rul: number): string {
    if (rul >= 70) return '#10b981'; // green
    if (rul >= 40) return '#f59e0b'; // orange
    return '#ef4444'; // red
  }

  // Get status badge class
  getStatusClass(status: string): string {
    switch (status) {
      case 'good': return 'status-good';
      case 'warning': return 'status-warning';
      case 'critical': return 'status-critical';
      default: return '';
    }
  }

  // ==============================================
  // Water Gauge Methods
  // ==============================================

  /**
   * Animate the wave by updating offset
   * Run outside Angular zone for better performance
   */
  private animateWave(): void {
    this.ngZone.runOutsideAngular(() => {
      const animate = () => {
        this.waveOffset = (this.waveOffset + 1) % 360;
        this.cdr.detectChanges();
        this.animationId = requestAnimationFrame(animate);
      };
      animate();
    });
  }

  /**
   * Get the water level Y position based on RUL value (0-100%)
   */
  getWaterLevel(rul: number): number {
    return 100 - rul;
  }

  /**
   * Get the color for the current RUL value
   * Colors match the dashboard theme: $color-good, $color-warning, $color-critical
   */
  getGaugeColor(rul: number): string {
    if (rul >= 80) return '#4caf50'; // Green
    if (rul >= 60) return '#66bb6a'; // Light green
    if (rul >= 40) return '#ffc107'; // Yellow
    if (rul >= 20) return '#ff9800'; // Orange
    return '#f44336'; // Red
  }

  /**
   * Get gradient stops for SVG water fill
   * Uses theme colors for consistent appearance
   */
  getGradientStops(): Array<{ offset: string; color: string }> {
    return [
      { offset: '0%', color: '#4caf50' },    // Green at top (100%)
      { offset: '20%', color: '#66bb6a' },   // Light green
      { offset: '40%', color: '#8bc34a' },   // Yellow-green transition
      { offset: '60%', color: '#ffc107' },   // Yellow
      { offset: '80%', color: '#ff9800' },   // Orange
      { offset: '100%', color: '#f44336' }   // Red at bottom (0%)
    ];
  }

  /**
   * Generate wave path for water surface
   */
  getWavePath(rul: number): string {
    const amplitude = 3;
    const frequency = 3;
    const yPercent = this.getWaterLevel(rul);
    const yPixel = (yPercent / 100) * this.gaugeSize;

    const points: string[] = [];
    const steps = 60;

    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * this.gaugeSize;
      const angle = ((x / this.gaugeSize) * frequency * 2 * Math.PI) + (this.waveOffset * Math.PI / 180);
      const waveY = yPixel + amplitude * Math.sin(angle);
      points.push(`${x},${waveY}`);
    }

    return `M${points.join(' L')}`;
  }

  /**
   * Generate wave mask path for water fill masking
   */
  getWaveMaskPath(rul: number): string {
    const amplitude = 3;
    const frequency = 3;
    const yPercent = this.getWaterLevel(rul);
    const yPixel = (yPercent / 100) * this.gaugeSize;

    const wavePoints: string[] = [];
    const steps = 60;

    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * this.gaugeSize;
      const angle = ((x / this.gaugeSize) * frequency * 2 * Math.PI) + (this.waveOffset * Math.PI / 180);
      const waveY = yPixel + amplitude * Math.sin(angle);
      wavePoints.push(`${x},${waveY}`);
    }

    const pathCommands = [
      `M${wavePoints[0]}`,
      ...wavePoints.slice(1).map(p => `L${p}`),
      `L${this.gaugeSize},${this.gaugeSize}`,
      `L0,${this.gaugeSize}`,
      'Z'
    ];

    return pathCommands.join(' ');
  }

  /**
   * Get a lighter color for wave highlight
   * Uses lighter versions of theme colors
   */
  getWaveColor(rul: number): string {
    if (rul >= 80) return '#66bb6a';
    if (rul >= 60) return '#8bc34a';
    if (rul >= 40) return '#ffd54f';
    if (rul >= 20) return '#ffb74d';
    return '#ef5350';
  }

  // Generate SVG path for vibration chart with dynamic range (all data points)
  getVibrationPath(axis: 'x' | 'y' | 'z'): string {
    const data = this.vibrationData[axis];
    if (!data || data.length === 0) return '';

    const width = 400;
    const height = 120;
    const { min: minVal, max: maxVal } = this.vibrationRange[axis];
    const range = maxVal - minVal || 1;

    // Use all data points without sampling
    const points = data.map((value, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = ((maxVal - value) / range) * height;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    });

    return `M ${points.join(' L ')}`;
  }

  // Get Y-axis labels for vibration chart
  getVibrationYAxisLabels(axis: 'x' | 'y' | 'z'): { top: string; middle: string; bottom: string } {
    const { min, max } = this.vibrationRange[axis];
    const middle = (min + max) / 2;
    return {
      top: max.toFixed(3),
      middle: middle.toFixed(3),
      bottom: min.toFixed(3)
    };
  }

  // Get the Y position of zero line for vibration chart (in SVG coordinates)
  getVibrationZeroLineY(axis: 'x' | 'y' | 'z'): number {
    const { min, max } = this.vibrationRange[axis];
    const range = max - min || 1;
    // If 0 is within range, calculate its position; otherwise return -1 (don't show)
    if (min <= 0 && max >= 0) {
      return ((max - 0) / range) * 120;
    }
    return -1; // 0 is not in range
  }

  // Generate SVG path for AE Raw data with dynamic range (all data points)
  getAERawPath(): string {
    const data = this.aeRawData.sensor1;
    if (!data || data.length === 0) return '';

    const width = 400;
    const height = 120;
    const { min: minVal, max: maxVal } = this.aeRange;
    const range = maxVal - minVal || 1;

    // Use all data points without sampling
    const points = data.map((value, i) => {
      const x = (i / (data.length - 1)) * width;
      const clampedValue = Math.max(minVal, Math.min(maxVal, value));
      const y = ((maxVal - clampedValue) / range) * height;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    });

    return `M ${points.join(' L ')}`;
  }

  // Get Y-axis labels for AE sensor chart
  getAEYAxisLabels(): { top: string; middle: string; bottom: string } {
    const { min, max } = this.aeRange;
    const middle = (min + max) / 2;
    return {
      top: max.toFixed(4),
      middle: middle.toFixed(4),
      bottom: min.toFixed(4)
    };
  }

  // Generate SVG path for FFT data (X, Y, Z axes)
  getFFTPath(axis: 'x' | 'y' | 'z'): string {
    const data = this.fftData[axis];
    if (!data || !data.magnitudes || data.magnitudes.length === 0) return '';

    const width = 400;
    const height = 120;
    const { min: minVal, max: maxVal } = this.fftRange[axis];
    const range = maxVal - minVal || 1;

    // Use all data points
    const points = data.magnitudes.map((value, i) => {
      const x = (i / (data.magnitudes.length - 1)) * width;
      const y = ((maxVal - value) / range) * height;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    });

    return `M ${points.join(' L ')}`;
  }

  // Get Y-axis labels for FFT chart
  getFFTYAxisLabels(axis: 'x' | 'y' | 'z'): { top: string; middle: string; bottom: string } {
    const { min, max } = this.fftRange[axis];
    const middle = (min + max) / 2;
    return {
      top: max.toFixed(1),
      middle: middle.toFixed(1),
      bottom: min.toFixed(1)
    };
  }

  // Get X-axis labels for FFT chart (frequency)
  getFFTXAxisLabels(axis: 'x' | 'y' | 'z'): string[] {
    const data = this.fftData[axis];
    if (!data || !data.frequencies || data.frequencies.length === 0) {
      return ['0', '640', '1280', '1920', '2560 Hz'];
    }
    const maxFreq = Math.max(...data.frequencies);
    const step = maxFreq / 4;
    return [
      '0',
      Math.round(step).toString(),
      Math.round(step * 2).toString(),
      Math.round(step * 3).toString(),
      Math.round(maxFreq).toString() + ' Hz'
    ];
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    // Close WebSocket connection
    if (this.vibrationService.close) {
      this.vibrationService.close();
    }
  }
}
