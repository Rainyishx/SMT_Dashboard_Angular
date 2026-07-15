import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductionStatusDonutComponent } from './production-status-donut.component';

describe('ProductionStatusDonutComponent', () => {
  let component: ProductionStatusDonutComponent;
  let fixture: ComponentFixture<ProductionStatusDonutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductionStatusDonutComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductionStatusDonutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
