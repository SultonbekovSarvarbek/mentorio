import { NextResponse } from "next/server";


export async function POST(request: Request) {
  try {
    
    
    const body = await request.json().catch(() => ({} as Record<string, unknown>));
    const email: string | undefined = body?.email as string | undefined;
    const name: string | undefined = body?.name as string | undefined;
    const startup: string | undefined = body?.startup as string | undefined;
    const phone: string | undefined = body?.phone as string | undefined;
    const telegram: string | undefined = body?.telegram as string | undefined;
    const whatsapp: string | undefined = body?.whatsapp as string | undefined;
    const locale: string | undefined = body?.locale as string | undefined;
    
    

    const accessTokenConfigured = Boolean(process.env.POLAR_ACCESS_TOKEN || process.env.POLAS_ACCESS_TOKEN);
    
    
    if (!accessTokenConfigured) {
      
      return NextResponse.json(
        { error: "Polar access token is not configured on the server." },
        { status: 503 }
      );
    }

    const productId = process.env.POLAR_SOLO_PRODUCT_ID || process.env.POLAS_SOLO_PRODUCT_ID;
    
    
    if (!productId) {
      
      return NextResponse.json(
        { error: "POLAR_SOLO_PRODUCT_ID is not set. Please configure your Solo plan product ID." },
        { status: 500 }
      );
    }

    // Get the actual origin from the request headers
    const headers = request.headers;
    const host = headers.get('host');
    const protocol = headers.get('x-forwarded-proto') || (host?.includes('localhost') ? 'http' : 'https');
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || `${protocol}://${host}`;
    
    

    // Create Polar checkout session for Solo lifetime pre-order
    // Create metadata object with only non-empty values
    const metadata: Record<string, string> = {
      plan: "solo_lifetime",
      locale: locale || "en",
    };
    
    if (name && name.trim()) metadata.customer_name = name.trim();
    if (startup && startup.trim()) metadata.startup_name = startup.trim();
    if (phone && phone.trim()) metadata.phone = phone.trim();
    if (telegram && telegram.trim()) metadata.telegram = telegram.trim();
    if (whatsapp && whatsapp.trim()) metadata.whatsapp = whatsapp.trim();

    const requestBody = {
      products: [productId],
      success_url: `${appUrl}/success`,
      customer_email: email,
      allow_discount_codes: true,
      require_billing_address: true,
      metadata: metadata,
      embed_origin: appUrl,
    };
    
    
    
    const polarResponse = await fetch('https://api.polar.sh/v1/checkouts/', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.POLAR_ACCESS_TOKEN || process.env.POLAS_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    

    if (!polarResponse.ok) {
      const errorData = await polarResponse.json().catch(() => ({ error: 'Failed to parse error response' }));
      
      return NextResponse.json(
        { error: `Polar API error: ${errorData.error || 'Unknown error'}` },
        { status: polarResponse.status }
      );
    }

    const session = await polarResponse.json();
    

    const url: string | undefined = session?.url || session?.checkout?.url;
    const clientSecret: string | undefined = session?.client_secret || session?.checkout?.client_secret;

    if (!url) {
      return NextResponse.json(
        { error: "Failed to create Polar checkout session." },
        { status: 500 }
      );
    }

    // Return the URL without embed parameter (for new tab opening)
    return NextResponse.json({ url: url, client_secret: clientSecret });
  } catch (error) {
    console.error("Polar checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create Polar checkout session" },
      { status: 500 }
    );
  }
}


