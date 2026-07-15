import { Component, OnInit } from '@angular/core';
import {getTrackingLayer2} from '../../../mocks/productionStatus/tracking_layer2_new';
import {from} from 'rxjs';
import {DashType} from '@progress/kendo-angular-charts';
@Component({
  selector: 'app-production-status-layer-two',
  templateUrl: './production-status-layer-two.component.html',
  styleUrls: ['./production-status-layer-two.component.scss']
})
export class ProductionStatusLayerTwoComponent implements OnInit {

  trackingDetailInformation;
  labels = [];
  planned = [];
  actual = [];
  yAxisTitle;

  public dashType: DashType = "dot";
  public minorGridLines = {
    color: 'rgba(255,255,255, 0.1)',
    visible: true
  };

  constructor() { }

  ngOnInit(): void {
    from(getTrackingLayer2()).subscribe( (res: any) => {
      this.trackingDetailInformation = res.data;
      console.log(this.trackingDetailInformation);
      let labels = [];
      let planned = [];
      let actual = [];
      let yAxisTitle;

      this.trackingDetailInformation.forEach( item => {
        labels.push(item.dateLabel);
        planned.push({
          q1: 0,
          q3: parseFloat(item.actual),
          mean: 0,
          lower: 0,
          median: parseFloat(item.plan),
          upper: 4.7,
          year: item.dateLabel
        });

        actual.push({
          q1: 0,
          q3: parseFloat(item.cumulativeActual),
          mean: 0,
          lower: 0,
          median: parseFloat(item.cumulativePlan),
          upper: 4.7,
          year: item.dateLabel
        });
        yAxisTitle = item.overallProductionUnit;
      });

      this.labels =  labels;
      this.planned = planned;
      this.actual = actual;
      this.yAxisTitle = yAxisTitle;

    });

  }

}
