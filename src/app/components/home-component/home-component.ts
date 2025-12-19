import { Component, inject, OnInit , OnDestroy } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ShoppingCartItem } from '../../models/ShoppingCartItem';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Route } from '@angular/router';
@Component({
  selector: 'app-home-component',
  imports: [RouterModule],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent implements OnInit,OnDestroy {
  
   var1 : ProductService = inject(ProductService);

     private prd_serv = inject(ProductService);

     items_products: ShoppingCartItem[] = []; 

     private route = inject(ActivatedRoute);
     
     One_cat : boolean = false;

   ngOnInit() {

      this.route.paramMap.subscribe( params =>{

        const type  =  params.get('Type');

         if(type === null || type === 'all'){

           this.prd_serv.get_data_filtred().subscribe( items => { this.items_products = items

            this.One_cat = false;

         }
            
          ); 

          
         }else{

          this.prd_serv.get_data_filtred(type).subscribe( item =>{ this.items_products = item 

            console.log(item)

            this.One_cat = true;
          });  
             
         }

     })
              
   }

  ngOnDestroy(){

 
   }


}
