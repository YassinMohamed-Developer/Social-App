import { Routes } from '@angular/router';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Login } from './features/login/login';
import { Register } from './features/register/register';
import { Notfound } from './features/notfound/notfound';
import { Timeline } from './features/timeline/timeline';
import { authGuard } from './Core/Auth/guards/Core/Guards/auth-guard';
import { guestGuard } from './Core/Auth/guards/guest-guard';
export const routes: Routes = [

{path:'',redirectTo:'login',pathMatch:'full'},
{path:'', component: AuthLayout, children:[
        {path:'login',component: Login ,title:'Login',canActivate:[guestGuard]},
        {path:'register',component: Register,title:'Register',canActivate:[guestGuard]},
    ]},
{path:'',component: MainLayout,children:[
    {path:'timeline',component:Timeline,title:'Timeline',canActivate:[authGuard]},
    ]},
{path:'notfound',component: Notfound,title:'Not Found'},
{path:'**',redirectTo:'notfound',pathMatch:'full'}

];
