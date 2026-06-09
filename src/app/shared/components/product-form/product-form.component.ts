import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from '../../models/Iproduct';
import { ProductService } from '../../services/productService.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit{
  editObjPatch!:Iproduct
  constructor(private _productService:ProductService, private _snackBar:MatSnackBar){

  }
  ngOnInit(): void {
    this.getEditedObj()
  }

  @ViewChild('productForm')productForm!:NgForm

  isInEditMode:boolean =false

onAddProduct(){
  if (this.productForm.form.valid){
    let New_Obj:Iproduct={
      ...this.productForm.form.value,
      serviceId: Date.now().toString()
    }
    this._productService.createNewProduct(New_Obj).subscribe({
      next:(data)=>{
        this._snackBar.open(data.msg)
        this.productForm.reset()
      },
      error: (err)=>{
        this._snackBar.open(err)
      }
    })
  }

}
getEditedObj(){
  this._productService.editObjects.subscribe({
    next: (data)=>{
      this.editObjPatch=data
      this.isInEditMode=true
      this.productForm.form.patchValue(data)
    }
  })
}
onUpdateProduct(){
  if(this.productForm.form.valid){
    let Updated_Obj:Iproduct={
      ...this.productForm.form.value,
      serviceId: this.editObjPatch.serviceId
    }
    this._productService.updatedProductObj(Updated_Obj).subscribe({
      next: (data)=>{
        this._snackBar.open(data.msg)
        this.isInEditMode=false
        this.productForm.reset()
      }
    })
  }

}
}
