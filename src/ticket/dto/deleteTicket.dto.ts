import { IsString, IsOptional, IsUUID } from 'class-validator';

export class DeleteTicketDto {
    @IsUUID()
    @IsOptional()
    uuid: string;

    @IsString()
    @IsOptional()
    name: string;
}