import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { OwnersService } from './services/owners.service';
import { CreateOwnerDto } from './dtos/create-owner.dto';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { UpdateOwnerDto } from './dtos/update-owner.dto';
import {
  ApiCreateOwner,
  ApiFindAllOwners,
  ApiFindOneOwner,
  ApiRemoveOwner,
  ApiUpdateOwner,
} from './swagger/owners.swagger';

@Controller('owners')
export class OwnersController {
  constructor(private readonly ownersService: OwnersService) {}

  @Post()
  @ApiCreateOwner()
  crate(@Body() createOwnerDto: CreateOwnerDto) {
    return this.ownersService.create(createOwnerDto);
  }

  @Get(':id')
  @ApiFindOneOwner()
  findOne(@Param('id') id: string) {
    return this.ownersService.findOne(id);
  }

  @Get()
  @ApiFindAllOwners()
  findAll(@Query() paginationQueryDto: PaginationQueryDto) {
    return this.ownersService.findAll(paginationQueryDto);
  }

  @Patch(':id')
  @ApiUpdateOwner()
  update(@Param('id') id: string, @Body() updateOwnerDto: UpdateOwnerDto) {
    return this.ownersService.update(id, updateOwnerDto);
  }

  @Delete(':id')
  @ApiRemoveOwner()
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.ownersService.remove(id);
  }
}
