import { IsOptional, IsString, IsUUID } from 'class-validator';

export class VerifySellerCodeDto {
  @IsString()
  sellerCode: string;

  @IsOptional()
  @IsUUID()
  sellerUuid: string;
}
