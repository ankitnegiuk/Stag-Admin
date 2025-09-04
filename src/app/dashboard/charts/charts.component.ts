import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { registerables } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexTooltip,
  ApexStroke,
} from 'ng-apexcharts';
import { DatePipe } from '@angular/common';

import { ActivatedRoute, Router } from '@angular/router';
import { ServicesService } from 'src/app/shared/services/services.service';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  tooltip: ApexTooltip;
  dataLabels: ApexDataLabels;
};

@Component({
  selector: 'app-charts',
  templateUrl: './charts.component.html',
  styleUrls: ['./charts.component.css'],
})
export class ChartsComponent implements OnInit {
  @ViewChild('chart')
  chart: any = ChartComponent;
  public chartOptions: any = <ChartOptions>{};
  dateRange: any;
  constructor(
    private router: Router,
    private toaster: ToastrService,
    private fb: FormBuilder,
    private ServicesService: ServicesService,
    private datePipe: DatePipe,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService
  ) {
    this.form = fb.group({
      pickerCtl: this.pickerCtl,
      pickerCtl1: this.pickerCtl1,
    });

    this.pickerCtl.valueChanges.subscribe((v) => {
      this.selectedDate = v;
    });
    this.pickerCtl1.valueChanges.subscribe((v) => {
      this.selectedDate1 = v;
      if (this.selectedDate != undefined && this.selectedDate1 != undefined) {
        this.getDashboardData();
      }
    });

  }

  ngOnInit(): void {
    this.GetData();
    this.setGraph();
  }

  category: any = [];
  data: any = [];
  resdata: any;

  setGraph() {
    this.category = [];
    this.data = [];
    var m: any;
    var date: any;
    var month: any;
    var year: any;
    var fullDate: any;
    this.resdata?.map((x: any) => {
      m = new Date(x.date).getMonth() + 1;
      date = new Date(x.date).getDate();
      year = new Date(x.date).getFullYear();
      if (m == 1) {
        month = 'Jan';
      } else if (m == 2) {
        month = 'Feb';
      } else if (m == 3) {
        month = 'Mar';
      } else if (m == 4) {
        month = 'Apr';
      } else if (m == 5) {
        month = 'May';
      } else if (m == 6) {
        month = 'Jun';
      } else if (m == 7) {
        month = 'Jul';
      } else if (m == 8) {
        month = 'Aug';
      } else if (m == 9) {
        month = 'Sep';
      } else if (m == 10) {
        month = 'Oct';
      } else if (m == 11) {
        month = 'Nov';
      } else if (m == 12) {
        month = 'Dec';
      }

      // fullDate = date + ',' + month + ' ' + year;
      fullDate = date + ' ' + month;

      this.category.push(fullDate);
      this.data.push(x.count);
    });

    this.chartOptions = {
      series: [
        {
          name: 'Views',
          data: this.data,
        },
      ],
      chart: {
        height: 350,
        type: 'area',
        zoom: {
          enabled: false,
        },
        toolbar: {
          show: false
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: 'smooth',
        show: true,
        lineCap: 'butt',
        colors: ['#2D5BE4'],
        width: 3,
        dashArray: 0,
      },
      colors: ['#2E93fA', '#66DA26', '#546E7A', '#E91E63', '#FF9800'],

      fill: {
        type: 'gradient',
        gradient: {
          shade: ['#2D5BE4', '#FFFFFF'],
          shadeIntensity: 15,
          opacityFrom: 0.7,
          opacityTo: 19,
        },
      },
      xaxis: {
        type: 'day',
        categories: this.category,
      },
      tooltip: {},
    };
  }

  filterType = 1;

  changeFilter(type: any) {
    this.filterType = type;
  }

  totalUsers: any;
  totalProducts: any;
  compList: any;
  form!: FormGroup;
  selectedDate: any;
  selectedDate1: any;
  date = new Date();
  pickerCtl = new FormControl(new Date());
  pickerCtl1 = new FormControl(new Date());


  GetData() {
    if (this.selectedDate != undefined && this.selectedDate1 != undefined) {

      var obj = {
        firstDate: this.selectedDate,
        secondDate: this.selectedDate1,
      };
    } else {
      var date = new Date();
      var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
      var lastDay = new Date();

      this.form.controls['pickerCtl'].setValue(firstDay);
      this.form.controls['pickerCtl1'].setValue(lastDay);

      var firstDay1 = this.datePipe.transform(firstDay, 'yyyy-MM-dd');
      var lastDay1 = this.datePipe.transform(lastDay, 'yyyy-MM-dd');
      this.selectedDate = firstDay1;
      this.selectedDate1 = lastDay1;

      var obj = {
        firstDate: this.selectedDate,
        secondDate: this.selectedDate1,
      };
    }
    this.spinner.show();

    this.ServicesService.postRequest(ApiUrl.adminDasboard, obj).subscribe({
      next: (res: any) => {

        this.totalUsers = res.totalUsers;
        this.totalProducts = res.totalProducts;
        this.compList = res.compList;
        this.resdata = res.cardUsing;

        if (this.resdata?.length > 0) {
          this.setGraph();
        }
        this.spinner.hide();
      },
      error: (err: any) => {
        this.spinner.hide();
        console.log(err);
        if (err.error) {
          var errorMessage = err.error.message;

          this.toaster.error(errorMessage);
        } else {
          var messages1 = err;
          if (messages1.status == 404) {
            this.toaster.error('HttpErrorResponse 404 Page Not Found');
          }
          if (messages1.status == !404) {
            this.toaster.error('Unknown Error');
          }
        }
      }
    });
  }



  // graph
  currentDate: any;
  toDayDate: any;
  firstDate: any;
  secondDate: any;
  firstD: any;
  lastD: any;
  currentMonth: any;
  currentYear: any;
  graphData: any;

  getDashboardData() {
    this.selectedDate = this.datePipe.transform(
      this.selectedDate,
      'yyyy-MM-dd'
    );
    this.selectedDate1 = this.datePipe.transform(
      this.selectedDate1,
      'yyyy-MM-dd'
    );

    this.GetData();
  }


}
