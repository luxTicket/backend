import { IsString, IsUUID, IsOptional, IsBoolean } from 'class-validator';

export class GetSellerDto {
  @IsOptional()
  @IsUUID()
  uuid: string;

  @IsOptional()
  @IsString()
  privateCode: string;

  @IsOptional()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  sellerCode: string;

  @IsOptional()
  @IsBoolean()
  archived: boolean;

  @IsOptional()
  @IsBoolean()
  active: boolean;
}
