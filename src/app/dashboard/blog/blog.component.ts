import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';
import Swal from 'sweetalert2';
import * as moment from 'moment';



@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent implements OnInit {
  createdDate: string;
  updatedDate: string;

  constructor(private router: Router, private route: ActivatedRoute,
    private ServicesService: ServicesService, private toaster: ToastrService,
    private spinner: NgxSpinnerService) { }


  FaqForm!: FormGroup;

  ngOnInit(): void {

    localStorage.removeItem('language');
    localStorage.removeItem('status');

    this.getBlog(this.InitialPage, this.language, this.status);
  }

  BlogData: any = []

  redirect() {
    this.router.navigateByUrl('/dashboard/blog-form')
  }
  @ViewChild('closeBtn') closeBtn!: ElementRef;

  page: any = 1
  total: number = 0;
  pageSize = 10;
  selectedPage: any;
  selectedHero: any = [];
  InitialPage: number = 1;
  count: number = 10;
  language: any = 'en'
  select: any = ''
  select1: any = ''
  status: any = ''
  innerData: any

  getBlog(pageno: any, language: any, status: any) {
    var obj = {
      page: pageno,
      status: +status
    }

    this.spinner.show();
    this.ServicesService.PostReqWithIdAndData(ApiUrl.allBlogs, language, obj).subscribe({
      next: (res: any) => {
        this.BlogData = res.data;
        this.total = res.total;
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
    }
    )
  }

  Searching(Data: any) {
    this.page = 1
    localStorage.setItem('page', this.page);
    if (Data == '') {
      this.language = "en";
      localStorage.setItem('language', this.language);
      this.getBlog(this.page, this.language, this.status);
    }
    else if (Data == 'pl') {
      this.language = "pl";
      localStorage.setItem('language', this.language);
      this.getBlog(this.page, Data, this.status);
    }
  }


  Searching1(Data: any) {
    localStorage.setItem('status', Data);
    if (Data.length == 0) {
      this.status = "";
      this.getBlog(this.page, this.language, this.status);
    }
    else if (this.status == Data) {
      this.status = Data;
      this.getBlog(this.page, this.language, Data);
    }
    else if (this.status != Data) {
      this.status = Data;
      this.page = 1
      this.getBlog(this.page, this.language, Data);
    }

  }

  openDetail(id: any) {
    id = id;
    this.router.navigate(['../blog-form', id], { relativeTo: this.route, });
  }

  DeleteBlog(id: any, data: any) {
    this.ServicesService.deleteFaq(ApiUrl.deleteBlog, id).subscribe((res: any) => {
      this.toaster.success(res.message);
      this.getBlog(this.InitialPage, this.language, this.status);
    });
    // this.closeModal();

  }

  confirmDeleteBox(id: any, data: any) {
    Swal.fire({
      title: 'Are you sure want to remove this BLOG ?',
      text: 'You will not be able to recover this file!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, remove it!',
      cancelButtonText: 'No, keep it',
      confirmButtonColor: '#000000',
    }).then((result) => {
      if (result.value) {
        this.DeleteBlog(id, data);
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        return;
      }
    });
  }

  closeModal(): void {
    this.closeBtn.nativeElement.click();
  }


  pageChanged(event: any) {
    this.page = event;
    this.selectedPage = event;
    localStorage.setItem('page', event);
    this.getBlog(this.page, this.language, this.status);
  }

  onAction(id: any, status: any) {
    var obj = {
      status: status
    }
    this.ServicesService.PutReqWithIdAndData(ApiUrl.activeInactiveBlog, id, obj).subscribe({
      next: (res: any) => {
        this.toaster.success(res.message)
        this.getBlog(this.page, this.language, this.status);
      }, error: (err: any) => {
        var messages1 = err;
        if (messages1.status == 404) {
          this.toaster.error('HttpErrorResponse 404 Page Not Found');
        }
        if (messages1.status == !404) {
          this.toaster.error('Unknown Error');
        }
      }
    })
  }

  ngOnDestroy() {
    localStorage.removeItem('page');
    localStorage.removeItem('language');
    localStorage.removeItem('status');
  }

}
