

import { Component, inject, OnInit,OnDestroy } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ShoppingCartItem } from '../../models/ShoppingCartItem';
import { RouterModule,Router, ActivatedRoute,RouterLink } from "@angular/router";
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-catalog-component',
  standalone : true,
  imports: [CommonModule,RouterModule],
  templateUrl: './catalog-component.html',
  styleUrls: ['./catalog-component.css']
})


export class CatalogComponent implements OnInit,OnDestroy{

   items_products: ShoppingCartItem[] = [];

   show_det : boolean = false ;

   prdct_id: number = -1;

   name!: string;

   category: string = '';

   Id: number = 0;

   private router = inject(Router);

   private route = inject(ActivatedRoute);

   private routeSub!: Subscription;

    
   constructor(private prdserv: ProductService){

   }

     
  ngOnInit(){

   this.route.paramMap.subscribe( params => {

    if(params.get('Type') !== null){

       this.category = String(params.get('Type'));
    }

    if(params.get('Id') !== null){

       this.Id = Number(params.get('Id'));
    }

   if( this.Id === 0 && (this.category === '' || this.category === 'all')  ){

      this.prdserv.get_data_filtred().subscribe((items) => { this.items_products = items });

   }else if(this.Id !== 0  && (this.category !== 'all' ) ){

      this.prdserv.get_data_filtred_by_id(this.Id).subscribe( (item) => { this.items_products = item  })
   
   }else if(this.Id === 0  && (this.category !== 'all' && this.category !== '') ){

      this.prdserv.get_data_filtred(this.category).subscribe( (items) => { this.items_products = items })
      
    }

   });


  }
   

   ngOnDestroy(){


    if (this.routeSub) {

      this.routeSub.unsubscribe();
    }

   }

   show_details(prd : ShoppingCartItem) :void{

       this.show_det = true; 
       
       this.prdct_id = prd.itemProduct.ProductId;

       console.log("button clicke" + " " + this.prdct_id + " " + this.show_det);
   }

  // navigate_to_cart(event: Event) :void{

  //     event.preventDefault();

  //      this.router.navigate(['/cart']);
  // }

}
