import { useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeSanitize from 'rehype-sanitize'

const defaultMarkdown = `# Markdown Renderer

Welcome to the **Markdown Renderer**.

Upload a Markdown file to preview it with support for:

- Headings
- Ordered and unordered lists
- Nested lists
- Tables
- Blockquotes
- \`inline code\`
- Code blocks
- **Bold text**
- *Italic text*
- ~~Strikethrough~~
- [Hyperlinks](https://react.dev)
- Images

> Upload a \`.md\` file to get started.
`

function App() {
  const [markdown, setMarkdown] = useState(defaultMarkdown)
  const [fileName, setFileName] = useState('Sample Markdown')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const fileInputRef = useRef(null)
  const articleRef = useRef(null)

  const processFile = (file) => {
    if (!file) return

    const fileNameLower = file.name.toLowerCase()

    if (!fileNameLower.endsWith('.md')) {
      setError('Please upload a Markdown (.md) file.')
      return
    }

    setError('')
    setCopied(false)

    const reader = new FileReader()

    reader.onload = (event) => {
      const content = event.target?.result

      if (typeof content !== 'string') {
        setError('Unable to read this Markdown file.')
        return
      }

      const cleanedContent = content.replace(/^\uFEFF/, '')

      if (!cleanedContent.trim()) {
        setError('The uploaded Markdown file is empty.')
        setMarkdown('')
        setFileName(file.name)
        return
      }

      setMarkdown(cleanedContent)
      setFileName(file.name)
    }

    reader.onerror = () => {
      setError('Unable to read this file. Please try another Markdown file.')
    }

    reader.readAsText(file)
  }

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0]
    processFile(file)
  }

  const handleDragOver = (event) => {
    event.preventDefault()
    event.stopPropagation()
    setIsDragging(true)
  }

  const handleDragEnter = (event) => {
    event.preventDefault()
    event.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (event) => {
    event.preventDefault()
    event.stopPropagation()

    if (event.currentTarget.contains(event.relatedTarget)) {
      return
    }

    setIsDragging(false)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    event.stopPropagation()

    setIsDragging(false)

    const file = event.dataTransfer.files?.[0]
    processFile(file)
  }

  const handleClear = () => {
    setMarkdown('')
    setFileName('')
    setError('')
    setCopied(false)
    setIsDragging(false)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleCopy = async () => {
    if (!markdown) return

    try {
      const renderedContent = articleRef.current

      if (!renderedContent) {
        throw new Error('Rendered Markdown content is unavailable.')
      }

      const htmlContent = renderedContent.innerHTML
      const plainTextContent = renderedContent.innerText

      if (
        navigator.clipboard?.write &&
        typeof ClipboardItem !== 'undefined'
      ) {
        const clipboardItem = new ClipboardItem({
          'text/plain': new Blob([plainTextContent], {
            type: 'text/plain',
          }),

          'text/html': new Blob([htmlContent], {
            type: 'text/html',
          }),

          'text/markdown': new Blob([markdown], {
            type: 'text/markdown',
          }),
        })

        await navigator.clipboard.write([clipboardItem])
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(plainTextContent)
      } else {
        throw new Error('Clipboard API is not supported.')
      }

      setError('')
      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      setError('Unable to copy the rendered Markdown content.')
      setCopied(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            {/* Logo */}
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.5 4.75h11A1.75 1.75 0 0 1 19.25 6.5v11A1.75 1.75 0 0 1 17.5 19.25h-11A1.75 1.75 0 0 1 4.75 17.5v-11A1.75 1.75 0 0 1 6.5 4.75Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m8 9 2.5 3L8 15m4.5 0H16"
                />
              </svg>
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold tracking-tight text-white sm:text-xl">
                Markdown Renderer
              </h1>

              <p className="hidden text-xs text-slate-400 sm:block sm:text-sm">
                Preview AI-generated Markdown with GitHub-Flavored Markdown
                support.
              </p>
            </div>
          </div>

          {/* Desktop copy button */}
          <button
            type="button"
            onClick={handleCopy}
            disabled={!markdown}
            aria-label="Copy rendered Markdown"
            className="hidden shrink-0 items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 shadow-sm transition-all hover:border-slate-600 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
          >
            {copied ? (
              <>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4 text-emerald-400"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m5 12 4 4L19 6"
                  />
                </svg>
                Copied
              </>
            ) : (
              <>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect
                    width="10"
                    height="10"
                    x="9"
                    y="9"
                    rx="1.5"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 15H5.5A1.5 1.5 0 0 1 4 13.5v-8A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V6"
                  />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Page introduction */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-400">
              Markdown
            </span>

            <span className="rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-400">
              Browser-based
            </span>

            <span className="rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-400">
              No upload required
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Upload and preview your Markdown
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            Render complex GitHub-Flavored Markdown directly in your browser.
            Your file stays local to your device.
          </p>
        </div>

        {/* Upload section */}
        <section
          aria-labelledby="upload-heading"
          className="mb-6 rounded-2xl border border-slate-800/80 bg-slate-900/70 p-4 shadow-2xl shadow-black/10 backdrop-blur-sm sm:p-5"
        >
          <div className="mb-4 flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-300">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 16V4m0 0L8 8m4-4 4 4"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 14v3.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V14"
                  />
                </svg>
              </div>

              <div>
                <h2
                  id="upload-heading"
                  className="text-sm font-semibold text-white sm:text-base"
                >
                  Upload Markdown
                </h2>

                <p className="text-xs text-slate-500 sm:text-sm">
                  Choose a file or drag and drop it below.
                </p>
              </div>
            </div>
          </div>

          <div
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative rounded-xl border-2 border-dashed p-6 transition-all duration-200 sm:p-8 ${
              isDragging
                ? 'border-blue-400 bg-blue-500/10 shadow-lg shadow-blue-500/5'
                : 'border-slate-700 bg-slate-950/40 hover:border-slate-600 hover:bg-slate-950/60'
            }`}
          >
            <div className="flex flex-col items-center justify-center text-center">
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                  isDragging
                    ? 'bg-blue-500/15 text-blue-400'
                    : 'bg-slate-800 text-slate-400'
                }`}
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-6 w-6"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 3.75h7.5L19 8.25v11A1.75 1.75 0 0 1 17.25 21h-10.5A1.75 1.75 0 0 1 5 19.25v-13.5A2 2 0 0 1 7 3.75Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 4v5h5M9 14h6m-6 3h4"
                  />
                </svg>
              </div>

              <h3 className="text-sm font-semibold text-slate-200 sm:text-base">
                {isDragging
                  ? 'Drop your Markdown file here'
                  : 'Drag & drop your .md file'}
              </h3>

              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Markdown files only
              </p>

              <div className="my-4 flex w-full max-w-xs items-center gap-3">
                <div className="h-px flex-1 bg-slate-800" />
                <span className="text-xs text-slate-600">OR</span>
                <div className="h-px flex-1 bg-slate-800" />
              </div>

              <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-black/10 transition-all hover:bg-slate-200 focus-within:ring-2 focus-within:ring-blue-500/50 active:scale-[0.98]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 16V4m0 0L8 8m4-4 4 4"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 14v3.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V14"
                  />
                </svg>

                Choose .md file

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".md,text/markdown"
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {/* File information */}
          {fileName && markdown && (
            <div className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-950/50 p-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 3.75h7.5L19 8.25v11A1.75 1.75 0 0 1 17.25 21h-10.5A1.75 1.75 0 0 1 5 19.25v-13.5A2 2 0 0 1 7 3.75Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m8.5 14 2.25 2.25L15.5 11.5"
                    />
                  </svg>
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Loaded file</p>

                  <p
                    className="truncate text-sm font-medium text-slate-200"
                    title={fileName}
                  >
                    {fileName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  Ready
                </span>

                <button
                  type="button"
                  onClick={handleClear}
                  className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-400 transition hover:border-slate-600 hover:bg-slate-800 hover:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  Clear
                </button>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-3 rounded-xl border border-red-900/60 bg-red-950/30 p-4 text-sm text-red-300"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="mt-0.5 h-5 w-5 shrink-0"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="8.5" />
                <path
                  strokeLinecap="round"
                  d="M12 8v4m0 3.25v.01"
                />
              </svg>

              <span>{error}</span>
            </div>
          )}
        </section>

        {/* Document preview */}
        <section
          aria-labelledby="document-heading"
          className="overflow-hidden rounded-2xl border border-slate-800 bg-white shadow-2xl shadow-black/20"
        >
          {/* Document toolbar */}
          <div className="flex flex-col gap-4 border-b border-slate-200 bg-slate-50 px-4 py-4 sm:px-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500 shadow-sm ring-1 ring-slate-200 sm:flex">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 3.75h7.5L19 8.25v11A1.75 1.75 0 0 1 17.25 21h-10.5A1.75 1.75 0 0 1 5 19.25v-13.5A2 2 0 0 1 7 3.75Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12h6m-6 3h6m-6 3h4"
                    />
                  </svg>
                </div>

                <div className="min-w-0">
                  <p
                    id="document-heading"
                    className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400"
                  >
                    Document
                  </p>

                  <p
                    className="mt-0.5 truncate text-sm font-semibold text-slate-800"
                    title={fileName}
                  >
                    {fileName || 'No document selected'}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="rounded-full bg-slate-200 px-2.5 py-1 text-[11px] font-bold tracking-wide text-slate-600">
                  GFM
                </span>

                <span className="hidden rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-medium text-emerald-700 sm:inline-flex">
                  Preview
                </span>
              </div>
            </div>

            {/* Mobile copy */}
            <button
              type="button"
              onClick={handleCopy}
              disabled={!markdown}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:cursor-not-allowed disabled:opacity-40 sm:hidden"
            >
              {copied ? (
                <>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 text-emerald-600"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m5 12 4 4L19 6"
                    />
                  </svg>
                  Copied successfully
                </>
              ) : (
                <>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect
                      width="10"
                      height="10"
                      x="9"
                      y="9"
                      rx="1.5"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 15H5.5A1.5 1.5 0 0 1 4 13.5v-8A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V6"
                    />
                  </svg>
                  Copy rendered content
                </>
              )}
            </button>
          </div>

          {/* Markdown output */}
          <article
            ref={articleRef}
            className="min-h-[560px] overflow-x-auto px-5 py-8 sm:px-8 sm:py-10 lg:px-14 lg:py-12"
          >
            {markdown ? (
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeSanitize]}
                components={{
                  h1: ({ children }) => (
                    <h1 className="mb-6 break-words border-b border-slate-200 pb-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                      {children}
                    </h1>
                  ),

                  h2: ({ children }) => (
                    <h2 className="mb-4 mt-10 break-words text-2xl font-bold tracking-tight text-slate-900">
                      {children}
                    </h2>
                  ),

                  h3: ({ children }) => (
                    <h3 className="mb-3 mt-8 break-words text-xl font-semibold text-slate-900">
                      {children}
                    </h3>
                  ),

                  h4: ({ children }) => (
                    <h4 className="mb-2 mt-6 break-words text-lg font-semibold text-slate-900">
                      {children}
                    </h4>
                  ),

                  p: ({ children }) => (
                    <p className="mb-5 break-words text-[15px] leading-7 text-slate-700">
                      {children}
                    </p>
                  ),

                  ul: ({ children }) => (
                    <ul className="mb-5 ml-6 list-disc space-y-2 text-[15px] leading-7 text-slate-700 marker:text-slate-400">
                      {children}
                    </ul>
                  ),

                  ol: ({ children }) => (
                    <ol className="mb-5 ml-6 list-decimal space-y-2 text-[15px] leading-7 text-slate-700 marker:font-medium marker:text-slate-500">
                      {children}
                    </ol>
                  ),

                  li: ({ children }) => (
                    <li className="break-words pl-1">{children}</li>
                  ),

                  blockquote: ({ children }) => (
                    <blockquote className="my-6 overflow-x-auto rounded-r-lg border-l-4 border-blue-300 bg-blue-50/70 px-5 py-3 text-slate-600">
                      {children}
                    </blockquote>
                  ),

                  strong: ({ children }) => (
                    <strong className="font-bold text-slate-900">
                      {children}
                    </strong>
                  ),

                  em: ({ children }) => (
                    <em className="italic text-slate-800">{children}</em>
                  ),

                  del: ({ children }) => (
                    <del className="text-slate-500">{children}</del>
                  ),

                  a: ({ children, href }) => (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-words font-medium text-blue-600 underline decoration-blue-300 underline-offset-2 transition hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    >
                      {children}
                    </a>
                  ),

                  code: ({ children, className }) => {
                    const isBlock = className?.includes('language-')

                    if (isBlock) {
                      return (
                        <code className="block whitespace-pre font-mono text-sm leading-6 text-slate-100">
                          {children}
                        </code>
                      )
                    }

                    return (
                      <code className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[13px] text-slate-800 ring-1 ring-slate-200">
                        {children}
                      </code>
                    )
                  },

                  pre: ({ children }) => (
                    <pre className="mb-6 max-w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-5 shadow-lg">
                      {children}
                    </pre>
                  ),

                  table: ({ children }) => (
                    <div className="mb-6 max-w-full overflow-x-auto rounded-xl border border-slate-200">
                      <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                        {children}
                      </table>
                    </div>
                  ),

                  thead: ({ children }) => (
                    <thead className="bg-slate-100">{children}</thead>
                  ),

                  tbody: ({ children }) => (
                    <tbody className="divide-y divide-slate-200">
                      {children}
                    </tbody>
                  ),

                  tr: ({ children }) => (
                    <tr className="transition-colors hover:bg-slate-50">
                      {children}
                    </tr>
                  ),

                  th: ({ children }) => (
                    <th className="border-b border-slate-200 px-4 py-3 font-semibold text-slate-900">
                      {children}
                    </th>
                  ),

                  td: ({ children }) => (
                    <td className="border-b border-slate-200 px-4 py-3 text-slate-700">
                      {children}
                    </td>
                  ),

                  img: ({ src, alt }) => (
                    <img
                      src={src}
                      alt={alt || 'Markdown image'}
                      loading="lazy"
                      className="my-6 max-w-full rounded-xl border border-slate-200 shadow-sm"
                    />
                  ),

                  hr: () => (
                    <hr className="my-8 border-0 border-t border-slate-200" />
                  ),
                }}
              >
                {markdown}
              </ReactMarkdown>
            ) : (
              <div className="flex min-h-[480px] items-center justify-center px-5 text-center">
                <div className="max-w-sm">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-7 w-7"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 3.75h7.5L19 8.25v11A1.75 1.75 0 0 1 17.25 21h-10.5A1.75 1.75 0 0 1 5 19.25v-13.5A2 2 0 0 1 7 3.75Z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12h6m-6 3h6"
                      />
                    </svg>
                  </div>

                  <h2 className="mt-5 text-lg font-semibold text-slate-800">
                    No Markdown loaded
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Upload or drag a Markdown file above to start rendering
                    your document.
                  </p>
                </div>
              </div>
            )}
          </article>
        </section>

        {/* Footer information */}
        <footer className="flex flex-col items-center justify-between gap-2 px-1 py-5 text-xs text-slate-500 sm:flex-row">
          <p>Markdown Renderer · Client-side preview</p>

          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Files stay in your browser</span>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App