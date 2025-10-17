# Snap2Prompt - AI Image Prompt Generator

This application allows you to upload an image and generate a rich, detailed, and creative prompt for AI art generation, content ideation, or creative writing. It leverages a powerful AI to analyze the image and create descriptive text based on a selected style.

## Features

-   **Image Upload:** Modern drag-and-drop and file selection interface.
-   **Style Selection:** Choose from different prompt styles (Artistic, Cinematic, Narrative, Technical).
-   **AI-Powered:** Uses a powerful AI model for fast and high-quality prompt generation.
-   **Copy & Download:** Easily copy the generated prompt to your clipboard or download it as a `.txt` file.
-   **Responsive Design:** Looks great on all devices, from mobile phones to desktops.

## Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) (version 18 or higher recommended)
-   A package manager like `npm`, `yarn`, or `pnpm`
-   An AI API Key (obtain one from your provider, e.g., [Google AI Studio](https://ai.google.dev/))

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/ai-image-prompt-generator.git
    cd ai-image-prompt-generator
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up your environment variables:**
    For local development, create a file named `.env` in the root of the project and add your API key:
    ```
    API_KEY=your_ai_api_key_here
    ```

### Running the Development Server

To start the app in development mode with hot-reloading:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) (or the port shown in your terminal) to view it in the browser.

## Deployment

This project is ready for deployment on platforms like **Vercel** or **Netlify**.

1.  **Push your code to a GitHub repository.**
2.  **Connect your repository** to your Vercel or Netlify account.
3.  **Configure the environment variable:**
    -   In your hosting provider's project settings, add an environment variable named `API_KEY` with your AI API key as the value.

The platform will automatically detect that it's a Vite project, run the `npm run build` command, and deploy the `dist` directory.