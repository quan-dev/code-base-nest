import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';

import { BaseHttpException } from '@/exceptions/base-http.exception';
import { ERROR_CODES } from '@/shared/definitions/constants/shared.const';
import { EResponseStatus } from '@/shared/definitions/enums/shared.enum';
import {
  TErrorResponse,
  TFailureResponse,
} from '@/shared/definitions/types/shared.type';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const statusCode = exception.getStatus();

    let errorResponse: TErrorResponse = {
      code: ERROR_CODES.ERR_500,
      data: null,
      message: exception.message || 'Internal server error',
    };

    if (exception instanceof BaseHttpException)
      errorResponse = exception.getResponse() as TErrorResponse;

    const failureResponse: TFailureResponse = {
      error: errorResponse,
      status: EResponseStatus.Failure,
    };

    response.status(statusCode).json(failureResponse);
  }
}
