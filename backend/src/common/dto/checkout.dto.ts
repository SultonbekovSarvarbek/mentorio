import { IsString, IsEmail, IsOptional, IsNumber } from 'class-validator';

export class CreateCheckoutDto {
  @IsEmail()
  email: string;

  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  startup?: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsString()
  @IsOptional()
  telegram?: string;

  @IsString()
  @IsOptional()
  whatsapp?: string;

  @IsNumber()
  @IsOptional()
  planIndex?: number;
}

export class CheckoutResponseDto {
  url: string;
}
