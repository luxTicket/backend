import { IsString, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class GetTicketDto {
  @IsUUID()
  @IsOptional()
  uuid: string;

  @IsString()
  @IsOptional()
  name: string;

  @IsBoolean()
  @IsOptional()
  archived: boolean;

  @IsBoolean()
  @IsOptional()
  active: boolean;
}
