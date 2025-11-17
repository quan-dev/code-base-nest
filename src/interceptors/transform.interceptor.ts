import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { EResponseStatus } from '@/shared/definitions/enums/shared.enum';
import { TSuccessResponse } from '@/shared/definitions/types/shared.type';
import {
  convertToCamelCase,
  convertToSnakeCase,
} from '@/shared/utils/convert.util';

@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<TSuccessResponse> {
    const request = context.switchToHttp().getRequest();

    if (request.body) request.body = convertToCamelCase(request.body);

    return next.handle().pipe(
      map((content) => {
        const successResponse: TSuccessResponse = {
          data: convertToSnakeCase(content.data) || null,
          meta: convertToSnakeCase(content.meta) || null,
          status: EResponseStatus.Success,
        };
        return successResponse;
      }),
    );
  }
}
