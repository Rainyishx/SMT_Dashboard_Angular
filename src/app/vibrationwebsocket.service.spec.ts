import { TestBed } from '@angular/core/testing';

import { VibrationwebsocketService } from './vibrationwebsocket.service';

describe('VibrationwebsocketService', () => {
  let service: VibrationwebsocketService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VibrationwebsocketService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
