import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Ticket } from './ticket.entity';
import { Repository } from 'typeorm';
import { GetTicketDto } from './dto/getTicket.dto';
import { CreateTicketDto } from './dto/createTicket.dto';
import { DeleteTicketDto } from './dto/deleteTicket.dto';

@Injectable()
export class TicketService {
  constructor(
    @InjectRepository(Ticket)
    private readonly ticketRepository: Repository<Ticket>,
  ) {}

  async find(filter: GetTicketDto): Promise<Ticket[]> {
    return  await this.ticketRepository.find({
      where: filter,
    });
  }

  async findOne(filter: GetTicketDto): Promise<Ticket> {
    return await this.ticketRepository.findOne({
      where: filter,
    });
  }

  async create(ticket: CreateTicketDto): Promise<Ticket> {
    ticket.price = ticket.price ?? ticket.basePrice;  

    return await this.ticketRepository.save(ticket);
  }

  async delete(ticket: DeleteTicketDto): Promise<Ticket> {
    const ticketToDelete = await this.ticketRepository.findOne({
      where: ticket,
    });

    return await this.ticketRepository.remove(ticketToDelete);
  }
}
