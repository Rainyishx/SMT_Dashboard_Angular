import { Component, OnInit } from '@angular/core';
import {getDigitalTwinAlert} from '../../../mocks/resource/digitaltwinAlert';
import {Router} from '@angular/router';
import { DateTime } from 'luxon';
import {getDigitalTwin} from '../../../mocks/resource/digitaltwin';

@Component({
  selector: 'app-machine-alerts',
  templateUrl: './machine-alerts.component.html',
  styleUrls: ['./machine-alerts.component.scss']
})
export class MachineAlertsComponent implements OnInit {

  machineAlerts = [];
  machines = [];

  pageSize = 10;

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.machineAlerts = getDigitalTwinAlert().data;
    this.machines = getDigitalTwin().data;


    // time conversion
    this.machineAlerts.forEach (item => {
      item.mcAlertTriggeredTime = DateTime.fromISO(item.mcAlertTriggeredTime).toFormat('hh:MM dd/mm/yyyy');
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

  navigateToMachine(mcName): void {
    this.router.navigate(['/machine-details', mcName]);
  }
}
