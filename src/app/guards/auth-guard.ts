import { Injectable } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, MaybeAsync, GuardResult, Router } from '@angular/router';
import { Auth } from '../services/auth';

// export const authGuard: CanActivateFn = (route, state) => {
//   return true;
// };
@Injectable() //providedIn:'root'
export class AuthGuard {

  constructor(
    private authService: Auth,
    private router: Router) {}
    
    canActivate(route: ActivatedRouteSnapshot, 
      state: RouterStateSnapshot): MaybeAsync<GuardResult> {
        
        if(this.authService.isAuthenticated){
          return true;
        }else{
          this.router.navigateByUrl('/login');
          return false;
        }
    }
    
}