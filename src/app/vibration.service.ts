import { Injectable } from "@angular/core";
import { Observable, Subject } from "rxjs";
import { VibrationwebsocketService } from "./vibrationwebsocket.service";

import { environment } from '@dis/settings/environments/environment';
import { map } from "rxjs/operators";

// WebSocket URL for prediction data
const URL = "ws://localhost:8765";

// Interface for raw sensor data point
export interface RawDataPoint {
  'Vibration_x (g)': number;
  'Vibration_y (g)': number;
  'Vibration_z (g)': number;
  'AE sensor (V)': number;
}

// Interface for PLC data
export interface PLCData {
  Timestamp: string;
  RunState: number;
  AutoMode: number;
  Alarm: number;
  Emergency: number;
  RunStateText: string;
  AutoModeText: string;
  AlarmText: string;
  EmergencyText: string;
  ProgramNo: number;
  BlockNo: number;
  ExecutingBlock: string;
  Feedrate: number;
  SpindleRPM: number;
  ToolNo: number;
  ToolName: string;
  ToolDia: number;
  ToolAngle: number | null;
  ToolLength: number;
  [key: string]: any;
}

// Interface for FFT data per axis
export interface FFTAxisData {
  frequencies: number[];
  magnitudes: number[];
}

// Interface for FFT data
export interface FFTData {
  X: FFTAxisData;
  Y: FFTAxisData;
  Z: FFTAxisData;
}

// Interface for component data
export interface ComponentData {
  component_type: string;
  health_indicator: number;
  status: string;
  rul: number;
  stats: {
    normal_windows: number;
    anomaly_windows: number;
    avg_anomaly_score: number;
  };
  selected_fea_list: Array<{ window_start_idx: number; window_end_idx: number }>;
  raw_data: RawDataPoint[];
  fft_data?: FFTData;
  context: {
    site: string;
    segment_id: string;
    asset_id: string;
    asset_type: string;
    start_utc: string;
    end_utc: string;
    fs_hz: number;
    plc: PLCData;
  };
}

// Interface for WebSocket prediction message
export interface PredictionMessage {
  type: string;
  site: string;
  asset_id: string;
  data: {
    schema: string;
    msg_type: string;
    segment_id: string;
    site: string;
    asset_id: string;
    asset_type: string;
    timestamp_utc: string;
    file_key: string | null;
    predicted_at: string;
    result: {
      timestamp_utc: string;
      mac_name: string;
      model: {
        name: string;
        version: string;
        task_type: string;
      };
      components: {
        [key: string]: ComponentData;
      };
    };
  };
}

@Injectable({
  providedIn: 'root'
})
export class VibrationService {
  public vibdatamessages: Subject<PredictionMessage>;
  public close: () => void;

  constructor(wsService: VibrationwebsocketService) {
    this.vibdatamessages = <Subject<PredictionMessage>>wsService.connect(URL).pipe(
      map(
        (response: MessageEvent): PredictionMessage => {
          const data = JSON.parse(response.data);
          return data;
        }
      )
    );
    this.close = () => wsService.close();
  }
}

