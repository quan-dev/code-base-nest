import { HttpException, HttpStatus } from '@nestjs/common';

import { TErrorResponse } from '@/shared/definitions/types/shared.type';

export class BaseHttpException extends HttpException {
  constructor(errorResponse: TErrorResponse, statusCode: HttpStatus) {
    super(errorResponse, statusCode);
  }
}
