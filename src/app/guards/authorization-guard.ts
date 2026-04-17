import { Injectable } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, MaybeAsync, GuardResult, Router } from '@angular/router';
import { Auth } from '../services/auth';

// export const authGuard: CanActivateFn = (route, state) => {
//   return true;
// };
@Injectable() //providedIn:'root'
export class AuthorizationGuard {

  constructor(
    private authService: Auth,
    private router: Router) {}
    
    canActivate(route: ActivatedRouteSnapshot, 
      state: RouterStateSnapshot): MaybeAsync<GuardResult> {
        
        if(this.authService.isAuthenticated){
          let requiredRoles = route.data['roles']
          let userRoles : string[] = this.authService.roles
          for(let role of userRoles){
            if(requiredRoles.includes(role)){
              return true;
            }
          }
          throw new Error("User is not authorized");
        }else{
          this.router.navigateByUrl('/login');
          return false;
        }
    }
    
}