import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MachineAlertsComponent } from './machine-alerts.component';

describe('MachineAlertsComponent', () => {
  let component: MachineAlertsComponent;
  let fixture: ComponentFixture<MachineAlertsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MachineAlertsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MachineAlertsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
