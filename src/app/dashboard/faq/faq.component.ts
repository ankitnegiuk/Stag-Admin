import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent implements OnInit {

  constructor(private router: Router, private route: ActivatedRoute,
    private spinner: NgxSpinnerService, private serviceServices: ServicesService, private toaster: ToastrService) { }

  ngOnInit(): void {

    localStorage.removeItem('language');
    localStorage.removeItem('FaqPage');

    this.getFaq(this.InitialPage, this.language, this.FaqPage);
  }

  FaqData: any = []

  redirect() {
    this.router.navigateByUrl('/dashboard/faq-form')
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

  FaqPage: any = ''


  getFaq(pageno: any, language: any, FaqPage: any) {
    var obj = {
      page: pageno,
      language: language,
      display: FaqPage
    }



    this.spinner.show();
    this.serviceServices.getFaqRequest(ApiUrl.getFaqs, obj).subscribe({
      next: (res: any) => {

        this.FaqData = res.data;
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
    }
    )
  }

  Searching(Data: any) {
    this.page = 1
    localStorage.setItem('page', this.page);
    if (Data == '') {
      this.language = "en";
      localStorage.setItem('language', this.language);
      this.getFaq(this.page, this.language, this.FaqPage);
    }
    else if (Data == 'pl') {
      this.language = "pl";
      localStorage.setItem('language', this.language);
      this.getFaq(this.page, Data, this.FaqPage);
    }
  }

  Searching1(Data: any) {
    this.page = 1
    localStorage.setItem('page', this.page);
    if (Data == '') {
      this.FaqPage = "";
      localStorage.setItem('FaqPage', this.FaqPage);
      this.getFaq(this.page, this.language, this.FaqPage);
    } else if (Data == 'home') {
      this.FaqPage = "home";
      localStorage.setItem('FaqPage', this.FaqPage);
      this.getFaq(this.page, this.language, this.FaqPage);
    }
    else if (Data == 'contact') {
      this.FaqPage = "contact";
      localStorage.setItem('FaqPage', this.FaqPage);
      this.getFaq(this.page, this.language, Data);
    }
  }


  openDetail(id: any) {
    id = id;
    this.router.navigate(['../faq-form', id], { relativeTo: this.route, });
  }

  DeleteFaq(id: any, data: any) {
    this.serviceServices.deleteFaq(ApiUrl.deleteFaq, id).subscribe((res: any) => {
      this.toaster.success(res.message);
      this.getFaq(this.InitialPage, this.language, this.FaqPage);
    });
    // this.closeModal();

  }
  confirmDeleteBox(id: any, data: any) {
    Swal.fire({
      title: 'Are you sure want to remove this FAQ ?',
      text: 'You will not be able to recover this file!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, remove it!',
      cancelButtonText: 'No, keep it',
      confirmButtonColor: '#000000',
    }).then((result) => {
      if (result.value) {
        this.DeleteFaq(id, data);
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
    this.getFaq(this.page, this.language, this.FaqPage);
  }

  ngOnDestroy() {
    localStorage.removeItem('page');
    localStorage.removeItem('language');
    localStorage.removeItem('FaqPage');
  }

}
