import { IsString, IsOptional, IsBoolean, IsNumber } from 'class-validator';

export class CreateTicketDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsNumber()
  @IsOptional()
  price: number;

  @IsNumber()
  basePrice: number;

  @IsBoolean()
  @IsOptional()
  archived: boolean;

  @IsBoolean()
  @IsOptional()
  active: boolean;
}
