import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EventService } from '.././../core/services/event.service';

import { ConfigService } from '.././../core/services/config.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthenticationService } from 'src/app/core/services/auth.service';
import { environment } from 'src/environments/environment';
import { ActivatedRoute, Router } from '@angular/router';
import { UserProfileService } from 'src/app/core/services/user.service';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-vendor-profile',
  templateUrl: './vendor-profile.component.html',
  styleUrls: ['./vendor-profile.component.scss']
})
export class VendorProfileComponent implements OnInit {

  isVisible: string;

  signupForm: FormGroup;
  submitted = false;
  error = '';
  successmsg = false;
  profile;
 
  isActive: string;
  constructor(private authenticationService: AuthenticationService,private formBuilder: FormBuilder,
    private router: Router, private userService: UserProfileService,private modalService: NgbModal,private route: ActivatedRoute, private configService: ConfigService, private eventService: EventService)
    { }

  ngOnInit(): void {
    this.signupForm = this.formBuilder.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });

    /**
     * horizontal-vertical layput set
     */
     const attribute = document.body.getAttribute('data-layout');

     this.isVisible = attribute;
     const vertical = document.getElementById('layout-vertical');
     if (vertical != null) {
       vertical.setAttribute('checked', 'true');
     }
     if (attribute == 'horizontal') {
       const horizontal = document.getElementById('layout-horizontal');
       if (horizontal != null) {
         horizontal.setAttribute('checked', 'true');
         console.log(horizontal);
       }
     }

    /**
     * Fetches the data
     */
    this.fetchData();
  }

   
  // convenience getter for easy access to form fields
  get f() { return this.signupForm.controls; }
    
   /**
   * Fetches the data
   */
    private fetchData() {
      this.configService.getConfig().subscribe(data => {
        this.profile = data.profile;
  
      });
    }

    ordersById:any;
    openModal(content: any,profile) {
      this.ordersById=profile.controls;
      this.modalService.open(content, { centered: true });
    }

    onSubmit() {
      this.submitted = true;
  
      // stop here if form is invalid
      if (this.signupForm.invalid) {
        return;
      } else {
        if (environment.defaultauth === 'firebase') {
          this.authenticationService.register(this.f.email.value, this.f.password.value).then((res: any) => {
            this.successmsg = true;
            if (this.successmsg) {
              this.router.navigate(['/dashboard']);
            }
          })
            .catch(error => {
              this.error = error ? error : '';
            });
        } else {
          this.userService.register(this.signupForm.value)
            .pipe(first())
            .subscribe(
              data => {
                this.successmsg = true;
                if (this.successmsg) {
                  this.router.navigate(['/account/login']);
                  
                }
              },
              error => {
                this.error = error ? error : '';
              });
        }
      }
    }
    
}
