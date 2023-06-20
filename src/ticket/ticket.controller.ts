import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { TicketService } from './ticket.service';
import { GetTicketDto } from './dto/getTicket.dto';
import { CreateTicketDto } from './dto/createTicket.dto';
import { DeleteTicketDto } from './dto/deleteTicket.dto';

@Controller('ticket')
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Get('/')
  async getService(
    @Query('uuid') uuid: string,
    @Query('name') name: string,
    @Query('archived') archived: boolean,
    @Query('active') active: boolean,
  ) {
    let getTicketDto: GetTicketDto = {
      uuid: uuid,
      name: name,
      archived: archived,
      active: active,
    };

    return await this.ticketService.find(getTicketDto);
  }

  @Get('/:uuid')
  async getOneService(@Param() getTicketDto: GetTicketDto) {
    return await this.ticketService.findOne(getTicketDto);
  }

  @Post('/')
  async createService(@Body() createTicketDto: CreateTicketDto) {
    return await this.ticketService.create(createTicketDto);
  }

  @Delete('/')
  async deleteService(@Body() deleteTicketDto: DeleteTicketDto) {
    return await this.ticketService.delete(deleteTicketDto);
  }
}
