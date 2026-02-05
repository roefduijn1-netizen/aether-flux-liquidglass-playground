# Aether Flux: LiquidGlass Playground

[aureliabutton]

Aether Flux is a visually immersive 'test program' designed to experiment with a futuristic 'LiquidGlass' design language, inspired by a hypothetical iOS 26 aesthetic. The application serves as a UI playground where users can interact with advanced glassmorphism effects, fluid animations, and dynamic backgrounds.

This project combines cutting-edge frontend visual techniques with a robust Cloudflare Workers backend, demonstrating how high-performance visuals can coexist with scalable edge infrastructure.

## 🌟 Project Overview

The core of the experience revolves around **LiquidGlass Sliders**—highly polished, interactive input components that mimic the physics of light and liquid. Users can manipulate these sliders to adjust real-time UI parameters such as blur intensity, transparency, saturation, and corner smoothing.

A central 'Test Subject' pane visualizes changes instantaneously, allowing designers and developers to explore the boundaries of web-based glassmorphism.

### Key Features

- **LiquidGlass Aesthetics**: Ultra-thin borders, heavy backdrop blurs, and high transparency layers mimicking next-gen OS interfaces.
- **Physics-Based Interactions**: Fluid animations and elastic responses using Framer Motion.
- **Dynamic Background Engine**: Real-time rendering of shifting mesh gradients and abstract forms.
- **Real-time Customization**: Instant visual feedback for blur, refraction, and opacity adjustments.
- **AI-Powered Backend**: Built on Cloudflare Agents SDK with Durable Objects for state management and AI capabilities.
- **Edge-Native**: Fully deployed on Cloudflare Workers for low-latency performance.

## 🛠️ Technology Stack

**Frontend**
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion
- **Components**: Shadcn/UI (Radix Primitives)
- **Icons**: Lucide React

**Backend & Infrastructure**
- **Runtime**: Cloudflare Workers
- **State Management**: Cloudflare Durable Objects
- **AI Integration**: Cloudflare AI Gateway + OpenAI SDK
- **Agent Framework**: Cloudflare Agents SDK
- **Protocol**: Model Context Protocol (MCP)

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18 or higher
- **Bun**: v1.0 or higher (Required package manager)
- **Cloudflare Account**: For deployment and AI Gateway access

### Installation

1. Clone the repository:
   git clone https://github.com/yourusername/aether-flux-playground.git
   cd aether-flux-playground

2. Install dependencies:
   bun install

### Configuration

This project requires Cloudflare AI Gateway credentials to function correctly.

1. Copy the example environment file (if available) or set up your `wrangler.jsonc` variables.
2. Ensure you have the following secrets configured in your Cloudflare dashboard or local environment:
   - `CF_AI_BASE_URL`: Your Cloudflare AI Gateway endpoint.
   - `CF_AI_API_KEY`: Your Cloudflare API Key.

## 💻 Development

To start the development server with hot-reload:

bun run dev

This will start the Vite server, typically at `http://localhost:5173`.

To run type checking:

bun run cf-typegen

## 📦 Deployment

This project is optimized for deployment on Cloudflare Workers.

[aureliabutton]

### Manual Deployment

1. Authenticate with Cloudflare:
   npx wrangler login

2. Deploy to the edge:
   bun run deploy

## 📂 Project Structure

- `/src`: Frontend React application.
  - `/components`: Reusable UI components (Shadcn/UI).
  - `/lib`: Utilities and API clients.
  - `/pages`: Application views.
- `/worker`: Cloudflare Workers backend code.
  - `agent.ts`: Main AI agent logic.
  - `userRoutes.ts`: API endpoints.
  - `core-utils.ts`: Durable Object bindings.

## 📄 License

This project is open-source and available under the MIT License.