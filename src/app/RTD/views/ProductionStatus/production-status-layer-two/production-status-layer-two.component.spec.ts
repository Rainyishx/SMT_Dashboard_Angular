import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductionStatusLayerTwoComponent } from './production-status-layer-two.component';

describe('ProductionStatusLayerTwoComponent', () => {
  let component: ProductionStatusLayerTwoComponent;
  let fixture: ComponentFixture<ProductionStatusLayerTwoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductionStatusLayerTwoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductionStatusLayerTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
