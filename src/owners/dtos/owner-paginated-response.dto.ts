import { ApiProperty } from '@nestjs/swagger';
import { OwnerResponseDto } from './owner-response.dto';
import { PaginationMetaDto } from 'src/common/dto/pagination-meta.dto';

export class OwnerPaginatedResponseDto {
  @ApiProperty({ type: [OwnerResponseDto] })
  data!: OwnerResponseDto[];

  @ApiProperty({ type: PaginationMetaDto })
  meta!: PaginationMetaDto;
}
