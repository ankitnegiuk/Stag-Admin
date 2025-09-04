import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/shared/services/apiUrl';
import { ServicesService } from 'src/app/shared/services/services.service';
import { MenuItem } from 'primeng/api';
import { EditorModule } from 'primeng/editor';
import { environment } from 'src/environments/environment';


export const toolbarOptions: any[] = [
  ['bold', 'italic', 'underline', 'strike'],
  ['blockquote', 'code-block'],
  [{ header: 1 }, { header: 2 }],
  [{ list: 'ordered' }, { list: 'bullet' }],
  [{ script: 'sub' }, { script: 'super' }],
  [{ indent: '-1' }, { indent: '+1' }],
  [{ direction: 'rtl' }],
  [{ size: ['small', false, 'large', 'huge'] }],
  [{ header: [1, 2, 3, 4, 5, 6, false] }],
  [{ font: [] }],
  [{ align: '' }, { align: 'center' }, { align: 'right' }, { align: 'justify' }],
  ['clean'],
  ['link'],
  ['code', 'formula'],
  ['superscript', 'subscript'],
];


@Component({
  selector: 'app-blog-form',
  templateUrl: './blog-form.component.html',
  styleUrls: ['./blog-form.component.css']
})

export class BlogFormComponent implements OnInit {

  constructor(private router: Router, private route: ActivatedRoute,
    private ServicesService: ServicesService, private toaster: ToastrService,
    private spinner: NgxSpinnerService) {
  }

  editorToolbarOptions = toolbarOptions;
  // quillConfig: any = quillConfig;


  BlogForm!: FormGroup;
  model: any = { title: '', description: '' }
  id: any
  BlogData: any
  Editing = false;
  submitted = false;
  select: any
  language: any
  FaqPage: any
  profileImage: any;
  localprofileImage: any;
  imgBaseUrl: string = environment.imgBaseUrl;
  text: any;
  text1: any



  ngOnInit(): void {
    this.BlogForm = new FormGroup({
      author: new FormControl('', [Validators.required]),
      title: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      language: new FormControl('', [Validators.required]),
      editor: new FormControl('', [Validators.required]),
      metaKeyword: new FormControl(''),
      metaDescription: new FormControl(''),

    });
    this.getFaqDetails();


  }


  selectFile(event: any) {
    var reader = new FileReader();
    var file = event.target.files[0];

    var extension = event.target.files[0].name.split('.').pop();
    if (extension == 'JPEG' || extension == 'JPG' || extension == 'jpeg' || extension == 'jpg') {
      if (file && file.type.match('image.*')) {
        // reader.readAsDataURL(event.target.files[0]);
        reader.readAsDataURL(file);
      } else {
        return;
      }
      // reader.readAsDataURL(event.target.files[0]);
      reader.onload = (_event) => {
        this.localprofileImage = reader.result;
        // this.profileImage = reader.result;
        const file = <File>event.target.files[0];
        this.profileImage = file;
      };
    } else {
      this.toaster.error("Only JPEG/JPG/jpeg/jpg file is required")
      return
    }


  }

  removeImg() {
    this.localprofileImage = '';
    this.profileImage = null;
  }

  get f(): { [key: string]: AbstractControl } {
    return this.BlogForm.controls;
  }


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
    if (this.BlogForm.invalid) {
      for (const control of Object.keys(this.BlogForm.controls)) {
        this.BlogForm.controls[control].markAsTouched();
      }
      return;
    }

    var author = this.BlogForm.value['author'];
    author = author.trim();
    var title = this.BlogForm.value['title'];
    title = title.trim();
    var description = this.BlogForm.value['description'];
    description = description.trim();



    if (this.language != undefined) {
      var obj = {
        author: author,
        title: title,
        language: this.language,
        editor: this.BlogForm.value['editor'],
      }

      var formData: any = new FormData();
      formData.append('image', this.profileImage);
      formData.append('title', title);
      formData.append('author', author);
      formData.append('description', description);
      formData.append('language', this.language);
      formData.append('editor', this.BlogForm.value['editor']);
      formData.append('metaKeyword', this.BlogForm.value['metaKeyword']);
      formData.append('metaDescription', this.BlogForm.value['metaDescription']);

    } else {
      this.toaster.error('Select Language')
      return
    }

    if (this.id == null || this.id == undefined) {
      this.spinner.show();
      this.ServicesService.postRequest(ApiUrl.addBlog, formData).subscribe({
        next: (res: any) => {
          if (res.success == true) {
            this.toaster.success('BLOG Added Successfully');
            this.spinner.hide();
            this.router.navigateByUrl('/dashboard/blog')
          } else {
            this.spinner.hide();
            this.toaster.error('Something Went Wrong Try Again');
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
    this.ServicesService.PutReqWithIdAndData(ApiUrl.updateBlog, this.id, formData).subscribe({
      next: (res: any) => {

        var message = res.message;
        if (res.message == 'Updated Successfully.') {
          this.toaster.success(res.message);
          this.spinner.hide();
          this.router.navigateByUrl('/dashboard/blog')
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
      this.ServicesService.getReqWithId(ApiUrl.getBlogById, this.id).subscribe({
        next: (res: any) => {
          this.BlogData = res.data;

          // author: author,
          // title: title,
          // language:this.language,
          // editor:this.BlogForm.value['editor'],

          if (this.BlogData.language == 'en') {

            this.BlogForm = new FormGroup({
              title: new FormControl(this.BlogData.title, [Validators.required]),
              author: new FormControl(this.BlogData.author, [Validators.required]),
              description: new FormControl(this.BlogData.description, [Validators.required]),
              language: new FormControl(1, [Validators.required]),
              editor: new FormControl(this.BlogData.editor, [Validators.required]),
              metaKeyword: new FormControl(this.BlogData.metaKeyword, [Validators.required]),
              metaDescription: new FormControl(this.BlogData.metaDescription, [Validators.required]),

            });

            this.language = 'en'

          } else if (this.BlogData.language == 'pl') {
            this.BlogForm = new FormGroup({
              title: new FormControl(this.BlogData.title, [Validators.required]),
              description: new FormControl(this.BlogData.description, [Validators.required]),
              language: new FormControl(2, [Validators.required]),
              editor: new FormControl(this.BlogData.editor, [Validators.required]),
              author: new FormControl(this.BlogData.author, [Validators.required]),
              metaKeyword: new FormControl(this.BlogData.metaKeyword, [Validators.required]),
              metaDescription: new FormControl(this.BlogData.metaDescription, [Validators.required]),
            });

            this.language = 'pl'
          }


          if (this.BlogData.image != "undefined" && this.BlogData.image != 'null') {
            this.profileImage = this.BlogData.image;
          }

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
