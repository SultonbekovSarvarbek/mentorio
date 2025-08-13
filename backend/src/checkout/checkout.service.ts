import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Polar } from '@polar-sh/sdk';
import { CreateCheckoutDto, CheckoutResponseDto } from '../common/dto/checkout.dto';

@Injectable()
export class CheckoutService {
  private polar: Polar;

  constructor(
    private configService: ConfigService,
  ) {
    // Initialize Polar SDK
    const accessToken = this.configService.get<string>('POLAR_ACCESS_TOKEN') || 
                       this.configService.get<string>('POLAS_ACCESS_TOKEN');
    
    this.polar = new Polar({
      accessToken: accessToken ?? "",
      server: "production", // Use production server
    });
  }

  async createPolarCheckout(checkoutData: CreateCheckoutDto): Promise<CheckoutResponseDto> {
    const { email, name, startup, phone, telegram, whatsapp } = checkoutData;

    // logs removed

    // Get product ID
    const productId = this.configService.get<string>('POLAR_SOLO_PRODUCT_ID') || 
                     this.configService.get<string>('POLAS_SOLO_PRODUCT_ID');
    
    if (!productId) {
      throw new Error('POLAR_SOLO_PRODUCT_ID is not set. Please configure your Solo plan product ID.');
    }

    // Get app URL for success redirect
    const appUrl = this.configService.get<string>('FRONTEND_URL') || 'http://localhost:3000';

    try {
      // logs removed
      
      // Create metadata object with only non-empty values
      const metadata: Record<string, any> = {
        plan: "solo_lifetime",
        locale: "en",
      };
      
      if (name && name.trim()) metadata.customer_name = name.trim();
      if (startup && startup.trim()) metadata.startup_name = startup.trim();
      if (phone && phone.trim()) metadata.phone = phone.trim();
      if (telegram && telegram.trim()) metadata.telegram = telegram.trim();
      if (whatsapp && whatsapp.trim()) metadata.whatsapp = whatsapp.trim();

      const checkoutRequest = {
        products: [productId],
        successUrl: `${appUrl}/success`,
        customerEmail: email,
        allowDiscountCodes: true,
        requireBillingAddress: true,
        metadata: metadata,
        embedOrigin: appUrl,
      };

      // logs removed

      const result = await this.polar.checkouts.create(checkoutRequest);
      
      // logs removed

      const checkoutUrl = result.url;
      
      if (!checkoutUrl) {
        throw new Error('Failed to create checkout session - no URL returned');
      }

      // logs removed
      return { url: checkoutUrl };

    } catch (error: any) {
      // logs removed
      
      // Handle different types of errors
      if (error.message?.includes('401') || error.message?.includes('unauthorized')) {
        throw new Error('Invalid Polar access token. Please check your configuration.');
      }
      
      if (error.message?.includes('404') || error.message?.includes('not found')) {
        throw new Error('Product not found. Please check your POLAR_SOLO_PRODUCT_ID.');
      }

      if (error.message?.includes('422') || error.message?.includes('validation')) {
        throw new Error(`Validation error: ${error.message}`);
      }
      
      throw new Error(error.message || 'Failed to create checkout session');
    }
  }

  async createStripeCheckout(checkoutData: CreateCheckoutDto): Promise<CheckoutResponseDto> {
    // TODO: Implement Stripe checkout if needed
    throw new Error('Stripe checkout not implemented yet');
  }
}
