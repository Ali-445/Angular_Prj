import { inject, Injectable } from '@angular/core';
import { Product } from '../models/Product';
import { ShoppingCartItem } from '../models/ShoppingCartItem';
import { ShoppingCart } from '../models/ShoppingCart';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, of, filter, map } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class ProductService {
  
   
      api_url : string = '/api/items';

      api_url1 : string = '/api/cart';

      fil_items !: ShoppingCartItem [];

private http : HttpClient = inject(HttpClient);

      constructor(){}
    

get_data_filtred(category: string = '' , id :number = 0) : Observable<ShoppingCartItem []>{


    if(id === 0 && ( category === '' || category === 'all') ){

       return this.http.get<ShoppingCartItem []>(this.api_url).pipe(

          map( items => items.filter( it => {
 
            return  it.itemProduct.productQuantite !== 0;

 
          }))

       )
         
   }else if( category !== ''){
   
      return this.http.get<ShoppingCartItem []>(this.api_url).pipe(

          map( items =>  items.filter( it => {
 
            return  it.itemProduct.productQuantite !== 0 && it.itemProduct.productType === category;
 
          }))

       )
   
  }else {

      return this.http.get<ShoppingCartItem []>(this.api_url).pipe(

         map(items => items.filter( it => {

         return it.itemProduct.productQuantite !== 0 && it.itemProduct.productType === category && it.itemProduct.productId === id;

        }))

      )

   }
     
}

get_data_filtred_by_id(id:number) : Observable <ShoppingCartItem[]>{

 return this.http.get<ShoppingCartItem []>(this.api_url).pipe(

    map( items => items.filter (it => {
  
       return  it.itemProduct.productId === id && it.itemProduct.productQuantite !== 0

        console.log(items)

      })
    
    

  )
 )

}


}
