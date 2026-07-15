import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {stylingConfig} from '../../../configs/stylingConfig';
import {getResourceStatusLayer3} from '../../../mocks/resource/resourceStatus_layer3';
import { DateTime, Duration } from 'luxon';

@Component({
  selector: 'app-machine-details',
  templateUrl: './machine-details.component.html',
  styleUrls: ['./machine-details.component.scss']
})
export class MachineDetailsComponent implements OnInit {

  mcName;
  minorGridLines;
  data: any = [];
  categories: any = [];
  mttr;
  mtbf;

  constructor(private route: ActivatedRoute, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {

    this.mcName = this.route.snapshot.paramMap.get('mcName');
    this.minorGridLines = stylingConfig.majorGridLines;
    getResourceStatusLayer3().then( (res: any) => {

      const result = [];

      // Manipulate items
      // Split results returned from backed end into intervals
      if (res.data.utilizations) {

        res.data.utilizations.forEach( item => {

          let i = DateTime.fromISO(item.fromTime);
          let end =  DateTime.fromISO(item.toTime);

          // TODO: Move hard coded values to configs
          const durationInterval = Duration.fromISOTime("00:10");
          while (i <= end) {
            result[i.toFormat("dd/MM HH:mm")] = item.valueStatus;
            i = i.plus(durationInterval);
          }

        } );


      }
      const data = [];
      for (const [key, value] of Object.entries(result)) {
        data.push({datetime: key, valueStatus: value});
        this.categories.push(key);
      }
      this.data = data;


    });

  }




}
