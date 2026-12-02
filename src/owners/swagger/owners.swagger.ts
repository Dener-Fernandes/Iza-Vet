import { applyDecorators } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateOwnerDto } from '../dtos/create-owner.dto';
import { OwnerResponseDto } from '../dtos/owner-response.dto';
import { ApiInternalServerErrorResponse } from 'src/common/decorators/api-internal-server-error-response.decorator';
import { OwnerPaginatedResponseDto } from '../dtos/owner-paginated-response.dto';
import { UpdateOwnerDto } from '../dtos/update-owner.dto';

export function ApiCreateOwner() {
  return applyDecorators(
    ApiOperation({ summary: 'Create a new owner' }),
    ApiBody({ type: CreateOwnerDto }),
    ApiResponse({
      status: 201,
      description: 'Created',
      type: OwnerResponseDto,
    }),
    ApiResponse({ status: 400, description: 'Bad request' }),
    ApiResponse({
      status: 409,
      description: 'Conflict',
    }),
    ApiInternalServerErrorResponse(),
  );
}

export function ApiFindAllOwners() {
  return applyDecorators(
    ApiOperation({ summary: 'List owners (paginated)' }),
    ApiResponse({
      status: 200,
      description: 'Success',
      type: OwnerPaginatedResponseDto,
    }),
    ApiInternalServerErrorResponse(),
  );
}

export function ApiFindOneOwner() {
  return applyDecorators(
    ApiOperation({ summary: 'Get an owner by id' }),
    ApiParam({ name: 'id', description: 'Owner UUID' }),
    ApiResponse({
      status: 200,
      description: 'Success',
      type: OwnerResponseDto,
    }),
    ApiResponse({ status: 404, description: 'Not found' }),
    ApiInternalServerErrorResponse(),
  );
}

export function ApiUpdateOwner() {
  return applyDecorators(
    ApiOperation({ summary: 'Partially update an owner' }),
    ApiParam({ name: 'id', description: 'Owner UUID' }),
    ApiBody({ type: UpdateOwnerDto }),
    ApiResponse({
      status: 200,
      description: 'Success',
      type: OwnerResponseDto,
    }),
    ApiResponse({ status: 400, description: 'Bad request' }),
    ApiResponse({ status: 404, description: 'Not found' }),
    ApiResponse({
      status: 409,
      description: 'Email or CPF already registered',
    }),
    ApiInternalServerErrorResponse(),
  );
}

export function ApiRemoveOwner() {
  return applyDecorators(
    ApiOperation({ summary: 'Soft delete an owner' }),
    ApiParam({ name: 'id', description: 'Owner UUID' }),
    ApiResponse({ status: 204, description: 'No content' }),
    ApiResponse({ status: 404, description: 'Not found' }),
    ApiInternalServerErrorResponse(),
  );
}
