import {
  HttpErrorResponse,
  HttpInterceptorFn,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';





export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const toastr = inject(ToastrService);

  return next(request).pipe(catchError((err:HttpErrorResponse) => {
    toastr.error(err.error?.message || 'An unknown error occurred!', 'Error');
    return throwError(() => err);
  }));

};
