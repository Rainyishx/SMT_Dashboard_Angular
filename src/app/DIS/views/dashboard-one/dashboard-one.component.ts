import { Component, Input, OnInit } from '@angular/core';
import {MocksLocalService} from '@dis/services/mocks/mocks.service';
import { Router } from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {getCppmLayer2} from 'src/app/RTD/mocks/kpis/cppm_layer2';
import {from} from 'rxjs';


@Component({
  selector: 'app-dashboard-one',
  templateUrl: './dashboard-one.component.html',
  styleUrls: ['./dashboard-one.component.scss']
})
export class DashboardOneComponent implements OnInit {
  data: any = [];

  constructor(private mocksLocalService: MocksLocalService , private router: Router, private http: HttpClient) {
  };

  Navigateto= function (url) {
    this.router.navigateByUrl(url);
};


  ngOnInit(): void {
    this.data = [...this.mocksLocalService.getSampleDataForGrid(), ...this.mocksLocalService.getSampleDataForGrid()];
    // this.http.post('/google-form/',

    from(getCppmLayer2()).subscribe(data => {
      console.log(data);
    });
  }
}
