import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seller } from './seller.entity';
import { Repository } from 'typeorm';
import { CreateSellerDto } from './dto/createSeller.dto';
import { GetSellerDto } from './dto/getSeller.dto';
import { VerifySellerCodeDto } from './dto/verifySellerCode.dto';
import { VerifyPrivateCodeDto } from './dto/verifyPrivateCode.dto';
import { UpdateSellerDto } from './dto/updateSeller.dto';

@Injectable()
export class SellerService {
  constructor(
    @InjectRepository(Seller) private sellerRepository: Repository<Seller>,
  ) {}

  async get(filter: GetSellerDto, all: boolean): Promise<Seller[]> {
    if (all) {
      return this.sellerRepository.find();
    }
    return this.sellerRepository.find({
      where: filter,
    });
  }

  async getOne(filter: GetSellerDto): Promise<Seller> {
    return this.sellerRepository.findOne({
      where: filter,
    });
  }

  async create(seller: CreateSellerDto): Promise<Seller> {
    return this.sellerRepository.save(seller);
  }

  async update(uuid: string, seller: UpdateSellerDto) {
    const sellerToUpdate: Seller = await this.getOne({
      uuid,
    } as GetSellerDto);

    return this.sellerRepository.save({
      ...sellerToUpdate,
      ...seller,
    });
  }

  async delete(uuid: string, force: boolean): Promise<Seller> {
    const seller: Seller = await this.getOne({
      uuid,
    } as GetSellerDto);

    if (force) {
      return this.sellerRepository.remove(seller);
    }
    seller.archived = true;

    return this.sellerRepository.save(seller);
  }

  async verifyCode(data: VerifySellerCodeDto): Promise<any> {
    console.log("data", data);
    if (data.sellerUuid) {
      const seller: Seller = await this.getOne({
        uuid: data.sellerUuid,
        active: true,
        archived: false
      } as GetSellerDto);

      if (seller.sellerCode === data.sellerCode) {
        return true;
      }
      throw new BadRequestException('Invalid seller code');
    }

    const seller = await this.getOne({
      sellerCode: data.sellerCode,
      active: true,
      archived: false
    } as GetSellerDto);

    if (seller) {
      return seller;
    }
    throw new BadRequestException('Invalid seller code');
  }

  async verifyPrivateCode(data: VerifyPrivateCodeDto): Promise<any> {
    if (data.sellerUuid) {
      const seller: Seller = await this.getOne({
        uuid: data.sellerUuid,
        active: true,
        archived: false
        } as GetSellerDto);

      if (seller.privateCode === data.privateCode) {
        return true;
      }
      throw new BadRequestException('Invalid private code');
    }

    const seller = await this.getOne({
      privateCode: data.privateCode,
      active: true,
      archived: false
    } as GetSellerDto);

    if (seller) {
      return seller;
    }
    throw new BadRequestException('Invalid private code');
  }
}
