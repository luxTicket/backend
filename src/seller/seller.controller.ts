import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Res,
} from '@nestjs/common';
import { SellerService } from './seller.service';
import { Seller } from './seller.entity';
import { CreateSellerDto } from './dto/createSeller.dto';
import { VerifySellerCodeDto } from './dto/verifySellerCode.dto';
import { GetSellerDto } from './dto/getSeller.dto';
import { VerifyPrivateCodeDto } from './dto/verifyPrivateCode.dto';
import { UpdateSellerDto } from './dto/updateSeller.dto';

@Controller('seller')
export class SellerController {
  constructor(private readonly sellerService: SellerService) {}

  @Get('/')
  async getSeller(
    @Query() params: GetSellerDto,
    @Query('all') all: boolean,
  ): Promise<any> {
    params = {
      archived: false,
      active: true,
      ...params,
    };
    params.active = !!params.active;
    params.archived = !!params.archived;
    delete params['all'];

    const sellers: Seller[] = await this.sellerService.get(
      params as GetSellerDto,
      all,
    );

    return {
      data: sellers,
      success: true,
    };
  }

  @Post('/')
  async createSeller(@Body() seller: CreateSellerDto): Promise<any> {
    const newSeller: Seller = await this.sellerService.create(seller);

    return {
      data: newSeller,
      success: true,
    };
  }

  @Put('/:uuid')
  async updateSeller(
    @Param('uuid') uuid: string,
    @Body() seller: UpdateSellerDto,
  ): Promise<any> {
    const updatedSeller: Seller = await this.sellerService.update(uuid, seller);

    return {
      data: updatedSeller,
      success: true,
    };
  }

  @Delete('/:uuid')
  async deleteSeller(
    @Param('uuid') uuid: string,
    @Query('force') force: boolean,
  ): Promise<any> {
    const seller: Seller = await this.sellerService.delete(
      uuid,
      force ?? false,
    );

    return {
      data: seller,
      success: true,
    };
  }

  @Post('/private-code')
  async createPrivateCode(
    @Body() data: VerifyPrivateCodeDto,
    @Res() res: any,
  ): Promise<any> {
    try {
      const code = await this.sellerService.verifyPrivateCode(data);

      return res.status(200).json({
        data: code,
        success: true,
      });
    } catch (err) {
      console.error(err);
      return res.status(400).json({
        data: null,
        success: false,
        error: err.message,
      });
    }
  }

  @Post('/code')
  async verifyCode(
    @Body() data: VerifySellerCodeDto,
    @Res() res: any,
  ): Promise<any> {
    try {
      const code = await this.sellerService.verifyCode(data);

      console.log("code", code);
      return res.status(200).json({
        data: code,
        success: true,
      });
    } catch (error) {
      console.error(error);
      return res.status(400).json({
        data: null,
        success: false,
        error: error.message,
      });
    }
  }
}
