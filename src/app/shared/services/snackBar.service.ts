import { Injectable, OnInit } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";

@Injectable({
    providedIn: 'root'
})
export class SnackBarService implements OnInit{
    constructor(private _snackBar:MatSnackBar){

    }
    ngOnInit(): void {
        
    }
    openSnackBar(msg:string){
        this._snackBar.open(msg, "Close",{
            horizontalPosition:'center',
            verticalPosition:'bottom',
            duration: 3000
        })

    }
}