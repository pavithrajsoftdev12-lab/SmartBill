import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-offline-activation',
  templateUrl: './offline-activation.component.html',
  styleUrls: ['./offline-activation.component.scss']
})
export class OfflineActivationComponent implements OnInit {

  isActive: string;
  constructor(public formBuilder: FormBuilder, private http: HttpClient) { }
 
  get form() {
    return this.productForm.controls;
  }

  productForm: FormGroup;

  // bread crumb items
  breadCrumbItems: Array<{}>;
  // Form submition
  submit: boolean;

  ngOnInit(): void {

    this.breadCrumbItems = [{ label: 'Ecommerce' }, { label: 'Add Product', active: true }];
    this.productForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.pattern('[a-zA-Z0-9]+')]],
      manufacture_name: ['', [Validators.required, Validators.pattern('[a-zA-Z0-9]+')]],
      manufacture_brand: ['', [Validators.required, Validators.pattern('[a-zA-Z0-9]+')]],
      price: ['', [Validators.required]],
    });
    this.submit = false;

    const attribute = document.body.getAttribute('data-layout');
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
  }
  

  validSubmit() {
    this.submit = true;
    const formData = new FormData();
    formData.append('name', this.productForm.get('name').value);
    formData.append('manufacture_name', this.productForm.get('manufacture_name').value);
    formData.append('manufacture_brand', this.productForm.get('manufacture_brand').value);
    formData.append('price', this.productForm.get('price').value);

    this.http.post<any>(`http://localhost:8000/api/products`, formData)
      .subscribe((data) => {
        return data;
      });
  }

}