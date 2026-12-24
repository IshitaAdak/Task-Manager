import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ApiResponse } from '../interfaces/api-response.interface.js';
import { Reflector } from '@nestjs/core';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<
  T,
  ApiResponse<T>
> {
  constructor(private reflector: Reflector) {}
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T>> {
      const response = context.switchToHttp().getResponse()
      const message=this.reflector.get<string>('response_message',context.getHandler())??'Request successful'
      return next.handle().pipe(
          map((data) => ({
              status: 'success',
              statusCode: response.statusCode,
              message,
              data:data??null
        }))
    )
  }
}
