export const newCategories = [
  {
    "id": "text",
    "label": "Text & Strings",
    "shortLabel": "Text",
    "blurb": "Local text & strings utilities."
  },
  {
    "id": "time",
    "label": "Date & Time",
    "shortLabel": "Time",
    "blurb": "Local date & time utilities."
  },
  {
    "id": "frontend",
    "label": "Frontend Design",
    "shortLabel": "Frontend",
    "blurb": "Local frontend design utilities."
  },
  {
    "id": "data",
    "label": "Data & Formats",
    "shortLabel": "Data",
    "blurb": "Local data & formats utilities."
  },
  {
    "id": "api",
    "label": "API Development",
    "shortLabel": "API",
    "blurb": "Local api development utilities."
  },
  {
    "id": "git",
    "label": "Git & Productivity",
    "shortLabel": "Git",
    "blurb": "Local git & productivity utilities."
  },
  {
    "id": "ai",
    "label": "AI Engineering",
    "shortLabel": "AI",
    "blurb": "Local ai engineering utilities."
  },
  {
    "id": "files",
    "label": "Images & Files",
    "shortLabel": "Files",
    "blurb": "Local images & files utilities."
  }
] as const;
export const newTools = [
  {
    "id": "extra-timestamp",
    "category": "time",
    "name": "Unix Timestamp Converter",
    "description": "Unix seconds or milliseconds ↔ ISO date",
    "path": "/tools/timestamp",
    "input": "1700000000",
    "option": ""
  },
  {
    "id": "extra-case",
    "category": "text",
    "name": "Text Case Converter",
    "description": "Convert text to common naming conventions",
    "path": "/tools/case",
    "input": "hello world",
    "option": ""
  },
  {
    "id": "extra-count",
    "category": "text",
    "name": "Word & Character Counter",
    "description": "Measure words, lines, characters and bytes",
    "path": "/tools/count",
    "input": "Hello world!",
    "option": ""
  },
  {
    "id": "extra-text-diff",
    "category": "text",
    "name": "Text Diff Checker",
    "description": "Compare two texts line by line",
    "path": "/tools/text-diff",
    "input": "hello\nworld",
    "option": "hello\nSYNTRA"
  },
  {
    "id": "extra-dedupe",
    "category": "text",
    "name": "Duplicate Line Remover",
    "description": "Remove repeated lines, preserving order",
    "path": "/tools/dedupe",
    "input": "apple\nbanana\napple",
    "option": ""
  },
  {
    "id": "extra-sort-lines",
    "category": "text",
    "name": "Line Sorter",
    "description": "Sort lines alphabetically or numerically",
    "path": "/tools/sort-lines",
    "input": "pear\napple\nbanana",
    "option": "ascending"
  },
  {
    "id": "extra-number-base",
    "category": "text",
    "name": "Number Base Converter",
    "description": "Convert arbitrary-size integers between bases",
    "path": "/tools/number-base",
    "input": "255",
    "option": "10"
  },
  {
    "id": "extra-slug",
    "category": "text",
    "name": "Slug Generator",
    "description": "Create a URL-friendly slug",
    "path": "/tools/slug",
    "input": "My New Project!",
    "option": ""
  },
  {
    "id": "extra-color",
    "category": "frontend",
    "name": "Color Format Converter",
    "description": "Convert HEX, RGB and HSL",
    "path": "/tools/color",
    "input": " #635bff",
    "option": ""
  },
  {
    "id": "extra-unit",
    "category": "frontend",
    "name": "CSS Unit Converter",
    "description": "Convert px, rem and em using a reference font size",
    "path": "/tools/unit",
    "input": "24",
    "option": "16"
  },
  {
    "id": "extra-random",
    "category": "text",
    "name": "Random String Generator",
    "description": "Generate secure alphanumeric strings",
    "path": "/tools/random",
    "input": "32",
    "option": ""
  },
  {
    "id": "extra-unicode",
    "category": "text",
    "name": "Unicode Inspector",
    "description": "Inspect Unicode code points and UTF-8 bytes",
    "path": "/tools/unicode",
    "input": "Hello 🌍",
    "option": ""
  },
  {
    "id": "extra-html",
    "category": "frontend",
    "name": "HTML Inspector",
    "description": "Inspect elements and structure of HTML locally",
    "path": "/tools/html",
    "input": "<main><h1>Hello</h1></main>",
    "option": ""
  },
  {
    "id": "extra-css-gradient",
    "category": "frontend",
    "name": "CSS Gradient Generator",
    "description": "Create a gradient with a live swatch",
    "path": "/tools/css-gradient",
    "input": "#635bff, #22d3ee",
    "option": "135"
  },
  {
    "id": "extra-shadow",
    "category": "frontend",
    "name": "Box Shadow Generator",
    "description": "Create a shadow with x, y, blur and spread",
    "path": "/tools/shadow",
    "input": "0, 12, 32, 0",
    "option": "#8877cc"
  },
  {
    "id": "extra-glass",
    "category": "frontend",
    "name": "Glassmorphism Generator",
    "description": "Generate translucent surface CSS",
    "path": "/tools/glass",
    "input": "12",
    "option": "0.2"
  },
  {
    "id": "extra-radius",
    "category": "frontend",
    "name": "Border Radius Generator",
    "description": "Generate four-corner CSS",
    "path": "/tools/radius",
    "input": "24, 8, 24, 8",
    "option": ""
  },
  {
    "id": "extra-animation",
    "category": "frontend",
    "name": "CSS Animation Generator",
    "description": "Generate fade/slide keyframes",
    "path": "/tools/animation",
    "input": "500",
    "option": "24"
  },
  {
    "id": "extra-flex",
    "category": "frontend",
    "name": "Flexbox Playground",
    "description": "Build flex layouts",
    "path": "/tools/flex",
    "input": "center",
    "option": "space-between"
  },
  {
    "id": "extra-grid",
    "category": "frontend",
    "name": "CSS Grid Playground",
    "description": "Generate responsive columns",
    "path": "/tools/grid",
    "input": "3",
    "option": "12"
  },
  {
    "id": "extra-contrast",
    "category": "frontend",
    "name": "Accessibility Contrast Checker",
    "description": "Calculate WCAG contrast ratio",
    "path": "/tools/contrast",
    "input": "#ffffff",
    "option": "#121827"
  },
  {
    "id": "extra-markdown",
    "category": "frontend",
    "name": "Markdown Preview",
    "description": "Preview headings, lists, links and code safely",
    "path": "/tools/markdown",
    "input": "# Hello\n\n**Welcome**",
    "option": ""
  },
  {
    "id": "extra-sql",
    "category": "data",
    "name": "SQL Keyword Formatter",
    "description": "Normalize SQL keyword capitalization outside strings",
    "path": "/tools/sql",
    "input": "select id, name from users where id = 1;",
    "option": ""
  },
  {
    "id": "extra-csv",
    "category": "data",
    "name": "CSV Viewer",
    "description": "Parse CSV into a table",
    "path": "/tools/csv",
    "input": "name,score\nAda,98\nLin,94",
    "option": ""
  },
  {
    "id": "extra-profile",
    "category": "data",
    "name": "CSV Data Profiler",
    "description": "Inspect rows, missing values and numeric columns",
    "path": "/tools/profile",
    "input": "name,score\nAda,98\nLin,94",
    "option": ""
  },
  {
    "id": "extra-typescript",
    "category": "data",
    "name": "JSON to TypeScript",
    "description": "Infer structural TypeScript types",
    "path": "/tools/typescript",
    "input": "{\"id\":1,\"name\":\"Ada\",\"tags\":[\"dev\"]}",
    "option": "Root"
  },
  {
    "id": "extra-python",
    "category": "data",
    "name": "JSON to Python Type Hints",
    "description": "Infer Python TypedDict field types",
    "path": "/tools/python",
    "input": "{\"id\":1,\"name\":\"Ada\"}",
    "option": "Root"
  },
  {
    "id": "extra-zod",
    "category": "data",
    "name": "JSON to Zod Schema",
    "description": "Infer a schema from a JSON sample",
    "path": "/tools/zod",
    "input": "{\"id\":1,\"active\":true}",
    "option": ""
  },
  {
    "id": "extra-yaml",
    "category": "data",
    "name": "YAML Validator & Formatter",
    "description": "Parse and normalize YAML",
    "path": "/tools/yaml",
    "input": "name: SYNTRA\nactive: true",
    "option": ""
  },
  {
    "id": "extra-xml",
    "category": "data",
    "name": "XML Validator",
    "description": "Validate and inspect an XML document",
    "path": "/tools/xml",
    "input": "<root><item>value</item></root>",
    "option": ""
  },
  {
    "id": "extra-mock",
    "category": "data",
    "name": "Mock Dataset Generator",
    "description": "Generate sample records with fake data",
    "path": "/tools/mock",
    "input": "10",
    "option": ""
  },
  {
    "id": "extra-chart",
    "category": "data",
    "name": "Data Visualization Playground",
    "description": "Render a bar chart from label,value CSV",
    "path": "/tools/chart",
    "input": "Jan,10\nFeb,18\nMar,13",
    "option": ""
  },
  {
    "id": "extra-stats",
    "category": "data",
    "name": "Statistical Calculator",
    "description": "Compute descriptive statistics",
    "path": "/tools/stats",
    "input": "2,4,4,8,12",
    "option": ""
  },
  {
    "id": "extra-http",
    "category": "api",
    "name": "HTTP Status Code Explorer",
    "description": "Look up HTTP status meanings",
    "path": "/tools/http",
    "input": "404",
    "option": ""
  },
  {
    "id": "extra-headers",
    "category": "api",
    "name": "HTTP Header Parser",
    "description": "Convert raw HTTP headers into JSON",
    "path": "/tools/headers",
    "input": "Content-Type: application/json\nCache-Control: no-cache",
    "option": ""
  },
  {
    "id": "extra-curl",
    "category": "api",
    "name": "cURL Request Builder",
    "description": "Build a shell-quoted cURL command",
    "path": "/tools/curl",
    "input": "https://example.com/api",
    "option": "GET"
  },
  {
    "id": "extra-response",
    "category": "api",
    "name": "API Response Viewer",
    "description": "Inspect pasted JSON response",
    "path": "/tools/response",
    "input": "{\"status\":\"ok\",\"items\":[1,2]}",
    "option": ""
  },
  {
    "id": "extra-openapi",
    "category": "api",
    "name": "OpenAPI Endpoint Viewer",
    "description": "List operations from OpenAPI JSON or YAML",
    "path": "/tools/openapi",
    "input": "{\"openapi\":\"3.0.0\",\"paths\":{\"/users\":{\"get\":{\"summary\":\"List users\"}}}}",
    "option": ""
  },
  {
    "id": "extra-env",
    "category": "api",
    "name": "Environment File Inspector",
    "description": "Validate .env lines and list variable names",
    "path": "/tools/env",
    "input": "PORT=3000\nNODE_ENV=development",
    "option": ""
  },
  {
    "id": "extra-cron",
    "category": "time",
    "name": "Cron Expression Builder",
    "description": "Build daily or weekly cron schedules",
    "path": "/tools/cron",
    "input": "09:30",
    "option": "*"
  },
  {
    "id": "extra-timezone",
    "category": "time",
    "name": "Timezone Converter",
    "description": "Convert date/time into an IANA timezone",
    "path": "/tools/timezone",
    "input": "2026-12-20T12:00:00Z",
    "option": "Asia/Kolkata"
  },
  {
    "id": "extra-mime",
    "category": "api",
    "name": "MIME Type Explorer",
    "description": "Look up MIME type by file extension",
    "path": "/tools/mime",
    "input": "json",
    "option": ""
  },
  {
    "id": "extra-git-command",
    "category": "git",
    "name": "Git Command Builder",
    "description": "Generate a safe command for a branch",
    "path": "/tools/git-command",
    "input": "feature/new-tool",
    "option": "switch"
  },
  {
    "id": "extra-gitignore",
    "category": "git",
    "name": "Gitignore Generator",
    "description": "Generate ignore rules for common stacks",
    "path": "/tools/gitignore",
    "input": "node,python",
    "option": ""
  },
  {
    "id": "extra-commit",
    "category": "git",
    "name": "Conventional Commit Builder",
    "description": "Assemble a conventional commit message",
    "path": "/tools/commit",
    "input": "add search to workspace",
    "option": "feat"
  },
  {
    "id": "extra-readme",
    "category": "git",
    "name": "README Generator",
    "description": "Create a Markdown starter README",
    "path": "/tools/readme",
    "input": "SYNTRA",
    "option": "Developer utility suite"
  },
  {
    "id": "extra-md-table",
    "category": "git",
    "name": "Markdown Table Generator",
    "description": "Turn CSV into a Markdown table",
    "path": "/tools/md-table",
    "input": "Tool,Status\nJSON,Ready\nCSV,Ready",
    "option": ""
  },
  {
    "id": "extra-semver",
    "category": "git",
    "name": "Semantic Version Calculator",
    "description": "Bump major, minor or patch versions",
    "path": "/tools/semver",
    "input": "2.5.0",
    "option": "minor"
  },
  {
    "id": "extra-changelog",
    "category": "git",
    "name": "Changelog Generator",
    "description": "Generate dated release notes from one item per line",
    "path": "/tools/changelog",
    "input": "Added tool search\nImproved accessibility",
    "option": "3.0.0"
  },
  {
    "id": "extra-tokens",
    "category": "ai",
    "name": "Token Estimator",
    "description": "Estimate token usage with an adjustable chars/token ratio",
    "path": "/tools/tokens",
    "input": "Your prompt goes here.",
    "option": "4"
  },
  {
    "id": "extra-cost",
    "category": "ai",
    "name": "LLM Cost Calculator",
    "description": "Estimate cost from manually entered per-million rates",
    "path": "/tools/cost",
    "input": "10000, 2000",
    "option": "0.5, 1.5"
  },
  {
    "id": "extra-prompt",
    "category": "ai",
    "name": "Prompt Playground",
    "description": "Substitute template variables locally",
    "path": "/tools/prompt",
    "input": "Summarize {{topic}} in {{length}} words.",
    "option": "{\"topic\":\"React\",\"length\":100}"
  },
  {
    "id": "extra-context",
    "category": "ai",
    "name": "Context Window Visualizer",
    "description": "Allocate input plus output tokens in a context window",
    "path": "/tools/context",
    "input": "8192",
    "option": "2500, 1000"
  },
  {
    "id": "extra-chunks",
    "category": "ai",
    "name": "RAG Chunking Playground",
    "description": "Split text by characters with overlap",
    "path": "/tools/chunks",
    "input": "Retrieval augmented generation combines retrieval and generation.",
    "option": "24, 6"
  },
  {
    "id": "extra-jsonl",
    "category": "ai",
    "name": "JSONL Dataset Editor",
    "description": "Validate and normalize JSON Lines",
    "path": "/tools/jsonl",
    "input": "{\"text\":\"example one\"}\n{\"text\":\"example two\"}",
    "option": ""
  },
  {
    "id": "extra-vector",
    "category": "ai",
    "name": "Vector Similarity Calculator",
    "description": "Compute cosine, Euclidean distance and dot product",
    "path": "/tools/vector",
    "input": "1,2,3",
    "option": "3,2,1"
  },
  {
    "id": "extra-template",
    "category": "ai",
    "name": "Prompt Template Inspector",
    "description": "List template variables and missing values",
    "path": "/tools/template",
    "input": "Explain {{topic}} to {{audience}}.",
    "option": "{\"topic\":\"RAG\"}"
  },
  {
    "id": "extra-image-size",
    "category": "files",
    "name": "Image Resizer",
    "description": "Resize and export a local image",
    "path": "/tools/image-size",
    "input": "800",
    "option": ""
  },
  {
    "id": "extra-image-compress",
    "category": "files",
    "name": "Image Compressor",
    "description": "Target JPEG file size in KB",
    "path": "/tools/image-compress",
    "input": "100",
    "option": ""
  },
  {
    "id": "extra-image-convert",
    "category": "files",
    "name": "Image Format Converter",
    "description": "Convert PNG, JPEG or WebP",
    "path": "/tools/image-convert",
    "input": "image/webp",
    "option": ""
  },
  {
    "id": "extra-svg",
    "category": "files",
    "name": "SVG Inspector",
    "description": "Inspect dimensions and element counts without rendering",
    "path": "/tools/svg",
    "input": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><circle r=\"8\"/></svg>",
    "option": ""
  },
  {
    "id": "extra-favicon",
    "category": "files",
    "name": "Favicon Generator",
    "description": "Create a 32×32 PNG favicon",
    "path": "/tools/favicon",
    "input": "32",
    "option": ""
  },
  {
    "id": "extra-screenshot",
    "category": "files",
    "name": "Screenshot Beautifier",
    "description": "Frame a local screenshot with gradient padding",
    "path": "/tools/screenshot",
    "input": "40",
    "option": ""
  },
  {
    "id": "extra-palette",
    "category": "files",
    "name": "Image Color Palette Extractor",
    "description": "Extract frequent image colors",
    "path": "/tools/palette",
    "input": "8",
    "option": ""
  },
  {
    "id": "extra-html-entities",
    "category": "text",
    "name": "HTML Character Inspector",
    "description": "Inspect HTML character references without rendering markup",
    "path": "/tools/html-entities",
    "input": "&amp; &lt; &#169;",
    "option": ""
  },
  {
    "id": "extra-json-pointer",
    "category": "data",
    "name": "JSON Pointer Explorer",
    "description": "Resolve an RFC 6901 pointer in a JSON document",
    "path": "/tools/json-pointer",
    "input": "{\"users\":[{\"name\":\"Ada\"}]}",
    "option": "/users/0/name"
  },
  {
    "id": "extra-hex-bytes",
    "category": "text",
    "name": "Hex Byte Converter",
    "description": "Convert UTF-8 text to hex and decode hex",
    "path": "/tools/hex-bytes",
    "input": "hello",
    "option": "encode"
  },
  {
    "id": "extra-epoch-difference",
    "category": "time",
    "name": "Date Difference Calculator",
    "description": "Compute elapsed days, hours and minutes",
    "path": "/tools/epoch-difference",
    "input": "2026-01-01T00:00:00Z",
    "option": "2026-12-20T12:00:00Z"
  },
  {
    "id": "extra-base64url",
    "category": "text",
    "name": "Base64URL Converter",
    "description": "Convert UTF-8 text to URL-safe Base64 and back",
    "path": "/tools/base64url",
    "input": "hello",
    "option": "encode"
  },
  {
    "id": "extra-http-query",
    "category": "api",
    "name": "Query String Builder",
    "description": "Build an encoded query from a JSON object",
    "path": "/tools/http-query",
    "input": "{\"q\":\"hello world\",\"page\":1}",
    "option": ""
  }
] as const;
