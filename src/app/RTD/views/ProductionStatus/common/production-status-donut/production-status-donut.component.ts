import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'app-production-status-donut',
  templateUrl: './production-status-donut.component.html',
  styleUrls: ['./production-status-donut.component.scss']
})
export class ProductionStatusDonutComponent implements OnInit {
  @Input() item;
  @Input() colorSeries;
  @Input() value;
  @Input() dataSeries;

  // Control the donut ring thickness (0-1, higher value = thinner ring)
  public holeSize: number = 0.9;


  constructor() { }

  ngOnInit(): void {
  }

}
