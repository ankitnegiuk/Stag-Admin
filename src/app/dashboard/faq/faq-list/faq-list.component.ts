import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';

@Component({
  selector: 'app-faq-list',
  templateUrl: './faq-list.component.html',
  styleUrls: ['./faq-list.component.css']
})
export class FaqListComponent implements OnInit {

  constructor(private router: Router, private route: ActivatedRoute,
    private ServicesService: ServicesService, private toaster: ToastrService,
    private spinner: NgxSpinnerService) { }


  FaqForm!: FormGroup;

  ngOnInit(): void {
    this.FaqForm = new FormGroup({
      title: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      language: new FormControl('', [Validators.required]),
      FaqPage: new FormControl('', [Validators.required]),

    });
    this.getFaqDetails();
  }


  get f(): { [key: string]: AbstractControl } {
    return this.FaqForm.controls;
  }

  model: any = { title: '', description: '' }
  id: any
  FaqData: any
  Editing = false;
  submitted = false;
  select: any
  language: any
  FaqPage: any

  saveValue(value: any) {
    if (value == 1) {
      this.language = 'en'
    } else if (value == 2) {
      this.language = 'pl'
    }
    return
  }

  saveValue1(value: any) {
    if (value == 'home') {
      this.FaqPage = 'home'
    } else if (value == 'contact') {
      this.FaqPage = 'contact'
    }
    return
  }


  submit() {
    this.submitted = true;
    if (this.FaqForm.invalid) {
      for (const control of Object.keys(this.FaqForm.controls)) {
        this.FaqForm.controls[control].markAsTouched();
      }
      return;
    }
    var title = this.FaqForm.value['title'];
    title = title.trim();
    var description = this.FaqForm.value['description'];
    description = description.trim();
    if (this.language != undefined && this.FaqPage != undefined) {
      var obj = {
        title: title,
        description: description,
        language: this.language,
        display: this.FaqPage
      }
    } else {
      this.toaster.error('Select Language and Page Type')
      return
    }

    if (this.id == null || this.id == undefined) {
      this.spinner.show();
      this.ServicesService.AddFaq(ApiUrl.addingFaq, obj).subscribe({
        next: (res: any) => {
          var message = res.message;
          if (res.message == 'FAQ Added Successfully') {
            this.toaster.success(res.message);
            this.spinner.hide();
            this.router.navigateByUrl('/dashboard/faq')
          } else {
            this.spinner.hide();
            this.toaster.error(res.message);
          }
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
    } else
      this.spinner.show();
    this.ServicesService.UpdateFaq(ApiUrl.updateFaq, obj, this.id).subscribe({
      next: (res: any) => {
        var message = res.message;
        if (res.message == 'Updated Successfully.') {
          this.toaster.success(res.message);
          this.spinner.hide();
          this.router.navigateByUrl('/dashboard/faq')
        } else {
          this.spinner.hide();
          this.toaster.error(res.message);
        }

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

  getFaqDetails() {
    this.route.params.subscribe((res: any) => {
      this.id = res.id;
    });
    if (this.id != null) {
      this.Editing = true
      this.spinner.show();
      this.ServicesService.getSpecificFaq(ApiUrl.getFaqById, this.id).subscribe({
        next: (res: any) => {

          this.FaqData = res.data;
          if (this.FaqData.language == 'en') {

            this.FaqForm = new FormGroup({
              title: new FormControl(this.FaqData.title, [Validators.required]),
              description: new FormControl(this.FaqData.description, [Validators.required]),
              language: new FormControl(1, [Validators.required]),
              FaqPage: new FormControl(this.FaqData.display, [Validators.required]),
            });

            this.language = 'en'

          } else if (this.FaqData.language == 'pl') {
            this.FaqForm = new FormGroup({
              title: new FormControl(this.FaqData.title, [Validators.required]),
              description: new FormControl(this.FaqData.description, [Validators.required]),
              language: new FormControl(2, [Validators.required]),
              FaqPage: new FormControl(this.FaqData.display, [Validators.required]),
            });

            this.language = 'pl'
          }
          this.FaqPage = this.FaqData.display;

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
  }

  ngOnDestroy(): void {
    this.Editing = false
  }

}
