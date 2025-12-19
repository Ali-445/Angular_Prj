import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ShoppingCart } from '../models/ShoppingCart';
import { ShoppingCartItem } from '../models/ShoppingCartItem';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from './product.service';

@Injectable({
  providedIn: 'root',
})

export class CartService {

 private http :HttpClient = inject(HttpClient);

 private api_url1: string = '/api/cart';

 private api_url:string = '/api/cart/0';

 get_data_filtred(): Observable <ShoppingCart []>{

 return this.http.get<ShoppingCart []>(this.api_url1).pipe(

  map(cart => {
        
   const itemsproduct =  cart[0].itemsProduct.filter(item => {

    return item.itemProduct.productQuantite !== 0 
          
     })

    cart[0].itemsProduct = itemsproduct;

     return cart
    }

       )       
    )
 }

 post_data1(cart : ShoppingCart) : Observable< ShoppingCart >{

 return this.http.post<ShoppingCart >(this.api_url,cart);
  
 }
     
}
