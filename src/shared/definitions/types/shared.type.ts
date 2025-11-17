import { Dayjs } from 'dayjs';

import { ERROR_CODES } from '@/shared/definitions/constants/shared.const';
import { EResponseStatus } from '@/shared/definitions/enums/shared.enum';

export type TDate = Date | Dayjs | number | string;
export type TErrorCodes = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

export type TErrorResponse<D = unknown> = {
  code: TErrorCodes;
  data: D;
  message: string;
};

export type TFailureResponse<D = unknown> = {
  error: TErrorResponse<D>;
  status: EResponseStatus;
};

export type TObjectBoolean = Record<string, boolean>;
export type TObjectNumber = Record<string, number>;
export type TObjectString = Record<string, string>;
export type TObjectUnknown = Record<string, unknown>;

export type TSuccessResponse<D = unknown, M = unknown> = {
  data: D;
  meta: M;
  status: EResponseStatus;
};
