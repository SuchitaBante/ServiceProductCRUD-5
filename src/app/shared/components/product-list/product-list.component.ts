import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/Iproduct';
import { ProductService } from '../../services/productService.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackBarService } from '../../services/snackBar.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  constructor(private _productService:ProductService , private _matDialog:MatDialog, private _snackBar:SnackBarService){}
  ngOnInit(): void {
    this.getAll()
  }
getAllProducts!:Iproduct[]

getAll(){
  this._productService.fetchAllProducts().subscribe({
    next:(data)=>{
      this.getAllProducts=data
    }
  })
  
}
onEditproduct(editObj:Iproduct){
  this._productService.editproductObj(editObj)

}
onRemoveProduct(removedId:string){
  let config= new MatDialogConfig()
  config.width='400'
  config.disableClose=true
  config.data=`Are you sure you want to remove the Product with id ${removedId}..?`

  let _matRef= this._matDialog.open(GetConfirmComponent,config)
  _matRef.afterClosed().subscribe((GetConfirm)=>{
    if (GetConfirm){
      this._productService.removeProduct(removedId).subscribe({
        next:(data)=>{
          this._snackBar.openSnackBar(data.msg)
        },
        error: (err)=>{
          this._snackBar.openSnackBar(err)
        }
      })
    }
  })
  

}

}
