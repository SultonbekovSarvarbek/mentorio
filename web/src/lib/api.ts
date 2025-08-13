// API configuration for NestJS backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const apiConfig = {
  baseUrl: API_BASE_URL,
  endpoints: {
    chat: '/chat',
    checkoutPolar: '/checkout/polar',
    checkoutStripe: '/checkout/stripe',
  }
};

export async function apiRequest<T>(
  endpoint: string, 
  options: RequestInit = {}
): Promise<T> {
  const url = `${apiConfig.baseUrl}${endpoint}`;
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include', // Include cookies for guest_id
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    
    // Handle rate limit specifically
    if (response.status === 429) {
      // Use the detailed message from backend (includes Russian text)
      throw new Error(errorData.detail || errorData.message || 'Rate limit exceeded');
    }
    
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}
