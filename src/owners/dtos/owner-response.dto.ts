import { ApiProperty } from '@nestjs/swagger';

export class OwnerResponseDto {
  @ApiProperty({ example: '9540227e-c014-4080-b378-2c54a89994f3' })
  id!: string;

  @ApiProperty({ example: 'John Doe' })
  fullName!: string;

  @ApiProperty({ example: '11999999999' })
  phone!: string;

  @ApiProperty({ example: 'john@example.com' })
  email!: string;

  @ApiProperty({ example: '12345678900' })
  cpf!: string;

  @ApiProperty({ example: 'Rua A, 123' })
  address!: string;

  @ApiProperty({ example: null, nullable: true })
  createdBy!: string | null;

  @ApiProperty({ example: null, nullable: true })
  updatedBy!: string | null;

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;

  @ApiProperty({ example: null, nullable: true })
  deletedAt!: string | null;
}
