import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { CheckoutService } from './checkout.service';
import { CreateCheckoutDto, CheckoutResponseDto } from '../common/dto/checkout.dto';

@Controller('checkout')
export class CheckoutController {
  constructor(private readonly checkoutService: CheckoutService) {}

  @Post('polar')
  async createPolarCheckout(@Body() checkoutData: CreateCheckoutDto): Promise<CheckoutResponseDto> {
    try {
      return await this.checkoutService.createPolarCheckout(checkoutData);
    } catch (error: any) {
      throw new HttpException(
        {
          statusCode: HttpStatus.BAD_REQUEST,
          message: error.message,
          error: 'Polar Checkout Failed'
        },
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Post('stripe')
  async createStripeCheckout(@Body() checkoutData: CreateCheckoutDto): Promise<CheckoutResponseDto> {
    return this.checkoutService.createStripeCheckout(checkoutData);
  }
}
