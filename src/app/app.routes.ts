import { Routes } from '@angular/router';
import { CatalogComponent } from './components/catalog-component/catalog-component';
import { CartComponent } from './components/cart-component/cart-component/cart-component';
import { HomeComponent } from './components/home-component/home-component';
import { RegisterComponent } from './components/register-component/register-component';
import { SingInComponent } from './components/sing-in-component/sing-in-component';
import { UnsavedChangesGuard } from './services/unsaved-changes.guard';

export const routes: Routes = [

    {path : '', component : HomeComponent},
    {path: 'home', component: HomeComponent },
    {path: 'home/:Type', component: HomeComponent },    
    {path: 'catalog', component: CatalogComponent },
    {path : 'cart', component : CartComponent,canDeactivate: [UnsavedChangesGuard]},
    {path: 'catalog/:Type', component: CatalogComponent },
    {path: 'catalog/:Type/:Id', component: CatalogComponent },
    {path: 'cart/:Id', component: CartComponent ,canDeactivate: [UnsavedChangesGuard] },
    { path: 'signin', component: SingInComponent }, 
    { path: 'register', component: RegisterComponent },  

];
