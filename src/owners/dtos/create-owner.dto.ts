import { IsEmail, IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateOwnerDto {
  @IsString()
  @IsNotEmpty()
  fullName!: string;

  @IsString()
  @IsNotEmpty()
  phone!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @Matches(/^\d{11}$/, {
    message: 'cpf must contain exactly 11 digits, numbers only',
  })
  cpf!: string;

  @IsString()
  @IsNotEmpty()
  address!: string;
}
