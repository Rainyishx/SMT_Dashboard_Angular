import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductionStatusLayerOneComponent } from './production-status-layer-one.component';

describe('ProductionStatusLayerOneComponent', () => {
  let component: ProductionStatusLayerOneComponent;
  let fixture: ComponentFixture<ProductionStatusLayerOneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductionStatusLayerOneComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductionStatusLayerOneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
