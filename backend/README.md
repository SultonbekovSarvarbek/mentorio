# Mentorio Backend (NestJS)

A robust NestJS backend for the Mentorio platform, handling AI chat, authentication, and payment processing.

## 🚀 Features

- **AI Chat API**: OpenAI GPT-4o-mini integration with custom Mentorio AI prompt
- **Rate Limiting**: Built-in rate limiting to prevent abuse
- **Checkout APIs**: Polar and Stripe payment integration
- **CORS Enabled**: Ready for frontend integration
- **TypeScript**: Full type safety with validation

## 📁 Project Structure

```
src/
├── chat/              # AI chat functionality
│   ├── chat.controller.ts
│   ├── chat.service.ts
│   └── chat.module.ts
├── checkout/          # Payment processing
│   ├── checkout.controller.ts
│   ├── checkout.service.ts
│   └── checkout.module.ts
├── common/            # Shared DTOs and utilities
│   └── dto/
├── app.module.ts      # Main application module
└── main.ts           # Application entry point
```

## 🛠 Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp env.example .env
   # Edit .env with your actual values
   ```

3. **Required Environment Variables:**
   ```
   OPENAI_API_KEY=your_openai_api_key
   POLAR_ACCESS_TOKEN=your_polar_token
   POLAR_SOLO_PRODUCT_ID=your_product_id
   FRONTEND_URL=http://localhost:3000
   PORT=3001
   ```

4. **Start development server:**
   ```bash
   npm run start:dev
   ```

## 🔗 API Endpoints

### Chat API
- **POST** `/chat` - Send message to AI mentor

### Checkout API
- **POST** `/checkout/polar` - Create Polar checkout session
- **POST** `/checkout/stripe` - Create Stripe checkout session

## 🏗 Deployment

### Production Build
```bash
npm run build
npm run start:prod
```

### Environment Setup
- Set `NODE_ENV=production`
- Configure proper `FRONTEND_URL` for CORS
- Use secure API keys in production

## 🔧 Development

- **Hot Reload**: `npm run start:dev`
- **Build**: `npm run build`
- **Testing**: `npm run test`
- **Linting**: `npm run lint`

## 🛡 Security Features

- Rate limiting (20 requests/minute)
- Input validation with class-validator
- CORS protection
- Environment-based configuration
- Secure API key handling

## 📊 Monitoring

The application logs important events:
- OpenAI API calls
- Payment processing
- Rate limit violations
- Error handling

Check console output for debugging information.