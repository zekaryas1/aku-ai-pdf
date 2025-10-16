# AKU-AI-PDF

![aku-screenshot](./screenshots/AKU-AI-PDF-2.jpg)

A web based PDF reader with AI integration, offline access and bring your own api key.

- **Features**:
    - View PDFs without an internet connection or downloads.
    - Easily navigate with outlines and page controls.
    - Chat with your PDF, get explanations, take quizzes, or generate notes as you read.
    - Add more context by dragging and dropping outlines to expand your AI conversations.
    - Bring your own Google API key for AI features—no backend connection, all data stays local.

## About TechStack

- This is a [Next.js](https://nextjs.org) project bootstrapped with [
  `create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
- Main opensource libraries used
    - [wojtekmaj/react-pdf: Display PDFs in your React app as easily as if they were images.](https://github.com/wojtekmaj/react-pdf?tab=readme-ov-file)
    - [remarkjs/react-markdown: Markdown component for React](https://github.com/remarkjs/react-markdown?tab=readme-ov-file)
    - [AI SDK by Vercel](https://ai-sdk.dev/docs/introduction)

## Getting Started

- Development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

- Build and serve
    - The app uses next's export output format
        - 'export': An exported build output, out directory, that only includes static HTML/CSS/JS. Useful for
          self-hosting without a Node.js server.

```
# build
npm build

# serve
npx serve@latest ./out
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


## Test e2e with Playwright

```shell
npx playwright test
   # Runs the end-to-end tests.

npx playwright test --ui
  # Starts the interactive UI mode.
  
npx playwright codegen
  # Auto generate tests with Codegen.
```