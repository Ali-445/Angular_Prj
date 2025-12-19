import { Component, inject } from '@angular/core';
import { Router,ActivatedRoute } from '@angular/router';
import { ShoppingCart } from '../../../models/ShoppingCart';
import { ProductService } from '../../../services/product.service';
import { ShoppingCartItem } from '../../../models/ShoppingCartItem';
import { CartService } from '../../../services/cart.service';
import { Observable,of } from 'rxjs';
import { map,catchError } from 'rxjs/operators';

@Component({
  selector: 'app-cart-component',
  imports: [],
  templateUrl: './cart-component.html',
  styleUrl: './cart-component.css',
})

export class CartComponent {

    private router = inject(Router);

    private route = inject(ActivatedRoute);

     cart: ShoppingCart = new ShoppingCart();

     isSaved: boolean = false;

     filtred !: ShoppingCartItem [];
     
    private prd_serv = inject(ProductService);

    private cart_service = inject(CartService);

    Id !: number;


ngOnInit(){

   this.route.paramMap.subscribe(params => {

    this.cart_service.get_data_filtred().subscribe(cart =>{
           this.cart = cart[0];
           this.calculer_total();
          })

    if(params.get('Id')){

       this.Id = Number(params.get('Id'));

       this.prd_serv.get_data_filtred_by_id(this.Id).subscribe(item =>{

       if(this.cart.itemsProduct.find(x => x.itemProduct.productId === this.Id) === undefined){
            
        this.cart.itemsProduct.unshift(item[0])
        this.cart.total = this.cart.itemsProduct.reduce((s,item) => s + (item.itemProduct.productPrice*item.Quantite),0)
       
       }else{

        this.add_Quantite(item[0])
      
      }

      })

    }     
    
   })
  
  }

  

    remove_item(item: ShoppingCartItem) :void{

     this.cart.itemsProduct =   this.cart.itemsProduct.filter(x =>
       
              x.itemProduct.productId !== item.itemProduct.productId);

     this.cart.total = this.cart.total - item.itemProduct.productPrice;
          
    }

    calculer_total():void{

     this.cart.total = this.cart.itemsProduct.reduce((s,item) => s + (item.itemProduct.productPrice*item.Quantite),0)

    }

    add_Quantite(item:ShoppingCartItem) :void{

     const index = this.cart.itemsProduct.findIndex(it => it.itemProduct.productId ==item.itemProduct.productId )
     
     if(this.cart.itemsProduct[index].itemProduct.productQuantite >= this.cart.itemsProduct[index].Quantite + 1)

        this.cart.itemsProduct[index].Quantite +=1;
      
      this.calculer_total();

    }

    remove_Quantite(item:ShoppingCartItem) :void{

     const index = this.cart.itemsProduct.findIndex(it => it.itemProduct.productId ==item.itemProduct.productId )

       if( this.cart.itemsProduct[index].Quantite -  1 >= 0){

        this.cart.itemsProduct[index].Quantite -=1;

          if(this.cart.itemsProduct[index].Quantite === 0)

             this.remove_item(this.cart.itemsProduct[index]);

       }

      this.calculer_total()
      
    }

    
   ngOnDestroy(){  

    

   }

}
