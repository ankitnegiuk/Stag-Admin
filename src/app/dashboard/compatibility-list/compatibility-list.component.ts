import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-compatibility-list',
  templateUrl: './compatibility-list.component.html',
  styleUrls: ['./compatibility-list.component.css']
})
export class CompatibilityListComponent implements OnInit {

  constructor(private router: Router, private serviceServices: ServicesService, private route: ActivatedRoute
    , private toaster: ToastrService, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    const Number: any = localStorage.getItem('page');
    if (Number == null) {
      this.getCompatibilityData(this.InitialPage)
    } else {
      this.getCompatibilityData(this.InitialPage)
      this.page = Number;
    }
  }
  compatibilityData: any

  redirect() {
    this.router.navigateByUrl('/dashboard/compatibility-form')
  }

  openDetail(id: any) {
    id = id;
    this.router.navigate(['../compatibility-form', id], { relativeTo: this.route, });
  }

  page: any = 1
  total: number = 0;
  pageSize = 10;
  selectedPage: any;
  selectedHero: any = [];
  InitialPage: number = 1;
  count: number = 20;



  getCompatibilityData(pageno: any) {
    var obj = {
      page: pageno,
    }
    this.spinner.show();
    this.serviceServices.postRequest(ApiUrl.gettingCompatibility, obj).subscribe({
      next: (res: any) => {
        this.compatibilityData = res.data;
        this.total = res.totalCount;
        this.spinner.hide();
      }, error: (err: any) => {
        this.spinner.hide();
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
    })
  }

  pageChanged(event: any) {
    this.page = event;
    this.selectedPage = event;
    localStorage.setItem('page', event);
    this.getCompatibilityData(this.page);
  }

  DeleteCompatibility(id: any) {
    this.spinner.show();
    this.serviceServices.deleteAllCompatibility(ApiUrl.deleteAll, id).subscribe((res: any) => {
      this.spinner.hide();
      this.toaster.success(res.message);
      this.getCompatibilityData(this.InitialPage);
    });
  }

  confirmDeleteBox(id: any) {
    Swal.fire({
      title: 'Are you sure want to remove this Device Name Group?',
      text: 'You will not be able to recover this file!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, remove it!',
      cancelButtonText: 'No, keep it',
      confirmButtonColor: '#000000',
    }).then((result) => {
      if (result.value) {
        this.DeleteCompatibility(id);
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        return;
      }
    });
  }

  ngOnDestroy() {
    localStorage.removeItem('page');
  }

}
