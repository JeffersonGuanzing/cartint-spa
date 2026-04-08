import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs/operators';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { inject } from '@angular/core';

export const ngxUiLoaderInterceptor: HttpInterceptorFn = (req, next) => {
  const ngxService = inject(NgxUiLoaderService);
  console.log('Actual request is ', req);
  ngxService.start();

  return next(req).pipe(finalize(() => ngxService.stop()));
};
