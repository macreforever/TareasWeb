import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Solo el POST de crear exige Bearer en la API.
  // Poner Authorization en el GET dispara un preflight CORS que la Function URL bloqueaba (HTTP 0).
  if (req.method !== 'POST') {
    return next(req);
  }

  const conToken = req.clone({
    setHeaders: { Authorization: 'Bearer dev' },
  });
  return next(conToken);
};
