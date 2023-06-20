import { IsOptional, IsString, IsUUID } from 'class-validator';

export class VerifyPrivateCodeDto {
  @IsString()
  privateCode: string;

  @IsOptional()
  @IsUUID()
  sellerUuid: string;
}
