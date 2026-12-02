import { applyDecorators } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';

export function ApiInternalServerErrorResponse() {
  return applyDecorators(
    ApiResponse({
      status: 500,
      description: 'Internal server error',
    }),
  );
}
