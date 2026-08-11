# Markdown Renderer

A browser-based Markdown rendering application built with React and Tailwind CSS. It allows users to upload a Markdown file and preview it with GitHub-Flavored Markdown (GFM) support.

## Features

- Upload `.md` Markdown files
- Drag and drop Markdown files
- GitHub-Flavored Markdown (GFM) support
- Headings
- Paragraphs
- Ordered and unordered lists
- Nested lists
- Tables
- Blockquotes
- Inline code
- Code blocks
- Bold, italic, and strikethrough text
- Hyperlinks
- Markdown images
- Responsive design
- Graceful handling of invalid and empty files
- UTF-8 BOM handling
- Sanitized Markdown rendering
- Copy rendered content as HTML and plain text
- Fully browser-based with no backend

## Tech Stack

- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Markdown
- Remark GFM
- Rehype Sanitize

## Setup

### 1. Clone the repository

```bash
git clone <github-repository-url>
2. Navigate to the project
cd markdown-renderer
3. Install dependencies
npm install
4. Start the development server
npm run dev

Open the local URL provided by Vite, usually:

http://localhost:5173
Production Build

Create a production build:

npm run build

Preview the production build:

npm run preview
Technical Implementation

The application runs entirely in the browser and does not require a backend.

When a Markdown file is uploaded:

The file is validated to ensure it is a Markdown file.
The FileReader API reads the file locally in the browser.
UTF-8 BOM characters are removed when present.
Empty or invalid files are handled with user-friendly error messages.
React Markdown renders the Markdown content.
Remark GFM enables GitHub-Flavored Markdown features such as tables and strikethrough.
Rehype Sanitize helps protect against unsafe HTML content.
Tailwind CSS is used to style the rendered Markdown and application interface.
Clipboard Support

The Copy button copies the rendered Markdown content using rich clipboard formats where supported.

The application provides:

text/html for rich-text applications
text/plain as a readable fallback

This allows applications such as Microsoft Word, Google Docs, and other rich-text editors to use the richest supported format.

If rich clipboard functionality is unavailable, the application falls back to plain text.

Error Handling

The application gracefully handles common edge cases, including:

Invalid file types
Empty Markdown files
Whitespace-only files
File reading errors
Unsupported clipboard functionality
Missing rendered content

The application remains usable without crashing when unexpected Markdown input is provided.

Responsive Design and Accessibility

The interface is designed to work across desktop, tablet, and mobile screen sizes.

Accessibility considerations include:

Semantic HTML elements
Keyboard-accessible controls
Native file input behavior
Clear interactive states
Responsive layouts
Readable typography
Horizontal scrolling for wide tables and code blocks
Safe handling of external links
AI Coding Assistant Usage

AI coding assistants were used as a development aid for exploring implementation approaches, debugging, improving UI/UX ideas, reviewing edge cases, and refining documentation.

The implementation was reviewed and adapted to ensure the code and technical decisions are fully understood.

Improvements With More Time

With additional time, I would consider adding:

Syntax highlighting for code blocks
Markdown source and preview split view
Individual code-block copy buttons
Keyboard shortcuts
File size and character count information
Automated unit and integration tests
More extensive Markdown edge-case testing
Additional accessibility testing
Improved upload and empty-state interactions
Optional document themes

The core assignment requirements were prioritized to deliver a polished and reliable experience within the requested 4–6 hour timeframe.

Live Application

To be added after deployment.

GitHub Repository

To be added after the repository is published.

License

This project was created as a frontend development assignment.