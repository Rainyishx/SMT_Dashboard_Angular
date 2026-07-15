import { Component, OnInit } from '@angular/core';
import {getOEELayer1} from '../../../mocks/productionStatus/oee_layer1';
import {from, Observable} from 'rxjs';
import {getTrackingLayer1} from '../../../mocks/productionStatus/tracking_layer1_new';
import {Router} from '@angular/router';

@Component({
  selector: 'app-production-status-layer-one',
  templateUrl: './production-status-layer-one.component.html',
  styleUrls: ['./production-status-layer-one.component.scss']
})
export class ProductionStatusLayerOneComponent implements OnInit {
  oeeInformation: any;
  trackingInformation: any;
  pageSize = 8;

  constructor(private router: Router) { }

  ngOnInit(): void{

    from(getOEELayer1()).subscribe( (res: any) => {
      this.oeeInformation = res.data;
      console.log(this.oeeInformation);
      this.oeeInformation.forEach(item => {


         let aColorSeries = [];
         let pColorSeries = [];
         let oeeColorSeries = [];
         let qColorSeries = [];
         if (item.aValueStatus == 1) {
           aColorSeries = ['#f5365c', '#40444a'];
         }else {
           aColorSeries = ['#2dce89', '#40444a'];
         }
         item.aDataSeries = [item.aValue, 100 - item.aValue];
         item.aColorSeries = aColorSeries;


         if (item.pValueStatus == 1) {
           pColorSeries = ['#f5365c', '#40444a'];
         }else {
           pColorSeries = ['#2dce89', '#40444a'];
         }
         item.pDataSeries = [item.pValue, 100 - item.pValue];
         item.pColorSeries = pColorSeries;

        if (item.qValueStatus == 1) {
          qColorSeries = ['#f5365c', '#40444a'];
        }else {
          qColorSeries = ['#2dce89', '#40444a'];
        }
        item.qDataSeries = [item.qValue, 100 - item.qValue];
        item.qColorSeries = qColorSeries;

        if (item.oeeValueStatus == 1) {
          oeeColorSeries = ['#f5365c', '#40444a'];
        }else {
          oeeColorSeries = ['#2dce89', '#40444a'];
        }
        item.oeeDataSeries = [item.oee, 100 - item.oee];
        item.oeeColorSeries = oeeColorSeries;

      });
    });


    from(getTrackingLayer1()).subscribe((res: any) => {
      console.log(res);
      this.trackingInformation = res.data;
    });
  }
  public onPageChange(state: any): void {
    this.pageSize = state.take;
  }

  gridSelectionChange(trackingInformationGrid, $event): void {
    console.log(trackingInformationGrid);
    console.log($event.selectedRows[0].dataItem);
    this.router.navigateByUrl('production-status-details');
  }


}
