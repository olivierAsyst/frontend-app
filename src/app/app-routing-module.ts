import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Profile } from './profile/profile';
import { Login } from './login/login';
import { LoadStudents } from './load-students/load-students';
import { LoadPayments } from './load-payments/load-payments';
import { Students } from './students/students';
import { Payments } from './payments/payments';
import { Dashboard } from './dashboard/dashboard';
import { AdminTemplate } from './admin-template/admin-template';
import { AuthGuard } from './guards/auth-guard';
import { AuthorizationGuard } from './guards/authorization-guard';

const routes: Routes = [
  {path: "", component : Login},
  {path: "login", component : Login},
  {path: "admin", component : AdminTemplate,
    canActivate: [AuthGuard],
    children: [
      {path: "home", component : Home},
      {path: "profile", component : Profile},
      {
        path: "loadStudents", component : LoadStudents,
        canActivate: [AuthorizationGuard], data: {roles: ['ADMIN']}
      },
      {
        path: "loadPayments", component : LoadPayments,
        canActivate: [AuthorizationGuard], data: {roles: ['ADMIN']}
      },
      {path: "students", component : Students},
      {path: "payments", component : Payments},
      {path: "dashboard", component : Dashboard}
    ]
}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
