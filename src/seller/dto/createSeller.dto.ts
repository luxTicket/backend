import { IsString, IsOptional, IsNumber, IsBoolean } from 'class-validator';

export class CreateSellerDto {
  @IsString()
  name: string;

  @IsString()
  sellerCode: string;

  @IsString()
  privateCode: string;

  @IsOptional()
  @IsBoolean()
  archived: boolean;
}
