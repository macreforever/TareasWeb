import { HttpInterceptorFn } from "@angular/common/http";

export const authInterceptor: HttpInterceptorFn = (req, next)=>{
    const conToken = req.clone({
        setHeaders: {Authorization:'Bearer dev'}
    });
    return next(conToken);
}
