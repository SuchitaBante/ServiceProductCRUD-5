import { Injectable } from "@angular/core";
import { Iproduct } from "../models/Iproduct";
import { Observable ,of, Subject} from "rxjs";
import { Ires } from "../models/Iproduct";

@Injectable({
    providedIn:'root'
})
export class ProductService{

    private editObjSub$: Subject<Iproduct>= new Subject<Iproduct>();
    editObjects: Observable<Iproduct>= this.editObjSub$.asObservable()

    prodArr: Array<Iproduct> =[
          {
    serviceId: "PS101",
    serviceName: "Netflix Subscription",
    provider: "Netflix",
    price: 649,
    imageUrl: "https://picsum.photos/id/1/600/400"
  },
  {
    serviceId: "PS102",
    serviceName: "Spotify Premium",
    provider: "Spotify",
    price: 119,
    imageUrl: "https://picsum.photos/id/10/600/400"
  },
  {
    serviceId: "PS103",
    serviceName: "Cloud Storage",
    provider: "DriveBox",
    price: 299,
    imageUrl: "https://picsum.photos/id/20/600/400"
  },
  {
    serviceId: "PS104",
    serviceName: "Online Tutoring",
    provider: "EduTech",
    price: 1999,
    imageUrl: "https://picsum.photos/id/30/600/400"
  },
  {
    serviceId: "PS105",
    serviceName: "Gym Membership",
    provider: "FitZone",
    price: 1499,
    imageUrl: "https://picsum.photos/id/40/600/400"
  },
  {
    serviceId: "PS106",
    serviceName: "Video Streaming",
    provider: "Prime Video",
    price: 299,
    imageUrl: "https://picsum.photos/id/50/600/400"
  },
  {
    serviceId: "PS107",
    serviceName: "Food Delivery Pass",
    provider: "QuickEats",
    price: 199,
    imageUrl: "https://picsum.photos/id/60/600/400"
  },
  {
    serviceId: "PS108",
    serviceName: "Music Production",
    provider: "SoundLab",
    price: 4999,
    imageUrl: "https://picsum.photos/id/70/600/400"
  },
  {
    serviceId: "PS109",
    serviceName: "Graphic Design",
    provider: "DesignPro",
    price: 3499,
    imageUrl: "https://picsum.photos/id/80/600/400"
  },
  {
    serviceId: "PS110",
    serviceName: "Website Hosting",
    provider: "HostMaster",
    price: 899,
    imageUrl: "https://picsum.photos/id/90/600/400"
  }
];
fetchAllProducts():Observable<Iproduct[]>{
    return of(this.prodArr)

}
createNewProduct(newObj:Iproduct): Observable<Ires<Iproduct>>{
    this.prodArr.unshift (newObj)
    return of ({
        msg: `The product with id ${newObj.serviceId} is Created successfully...!!!`,
        data: newObj
    })

}
editproductObj(editObj:Iproduct){
    this.editObjSub$.next(editObj)

}
updatedProductObj(updatedObj:Iproduct){
    let GETINDEX= this.prodArr.findIndex((p)=>p.serviceId===updatedObj.serviceId)
    this.prodArr[GETINDEX]=updatedObj
    return of ({
    msg: `The product with Id ${updatedObj.serviceId} is updated Successfully...!!!`,
    data:updatedObj

        })
    }
    removeProduct(removeId:string){
        let GETINDEX = this.prodArr.findIndex((p) => p.serviceId=== removeId)
        let arr= this.prodArr.splice(GETINDEX,1)
        return of ({
           
                msg:`The product with id ${removeId} is removed successfully...!!!`,
                data: arr[0]
            })
        
    }

}
