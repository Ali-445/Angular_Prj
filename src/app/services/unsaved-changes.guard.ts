import { inject, Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';
import { Observable } from 'rxjs';
import { CartComponent } from '../components/cart-component/cart-component/cart-component';
import { CartService } from './cart.service';
import { map,catchError,of } from 'rxjs';
import { HttpTestingController } from '@angular/common/http/testing';

@Injectable({
  providedIn: 'root'
})
export class UnsavedChangesGuard implements CanDeactivate<CartComponent> {

   private service = inject(CartService);
    
  canDeactivate(cart : CartComponent) : Observable<boolean> {
      console.log("✅ Guard exécuté");
    return this.service.post_data1(cart.cart).pipe(
      map(() => true),   
      catchError(() => of(true)) 
      
    );
  
  }
}