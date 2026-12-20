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
  },
{"id":"extra-whitespace","category":"text","name":"Whitespace Remover","description":"Trim spaces, collapse whitespace or remove it entirely","path":"/tools/whitespace","input":"  Hello   world \n SYNTRA  ","option":"collapse"},
{"id":"extra-reverse","category":"text","name":"Text Reverser","description":"Reverse text by grapheme clusters","path":"/tools/reverse","input":"SYNTRA 🌍","option":""},
{"id":"extra-repeat","category":"text","name":"Text Repeater","description":"Repeat text a bounded number of times","path":"/tools/repeat","input":"Hello ","option":"3"},
{"id":"extra-truncate","category":"text","name":"Text Truncator","description":"Truncate to a grapheme limit","path":"/tools/truncate","input":"Build smarter with SYNTRA","option":"12"},
{"id":"extra-prefix","category":"text","name":"Text Prefix & Suffix","description":"Apply a prefix and suffix to every line","path":"/tools/prefix","input":"one\ntwo","option":"[, ]"},
{"id":"extra-sentences","category":"text","name":"Sentence Counter","description":"Count language-aware sentence boundaries","path":"/tools/sentences","input":"Hello! Are you ready? Let's build.","option":""},
{"id":"extra-random-number","category":"text","name":"Random Number Generator","description":"Generate an unbiased secure random integer","path":"/tools/random-number","input":"1","option":"100"},
{"id":"extra-roman","category":"text","name":"Roman Numeral Converter","description":"Convert Roman numerals and integers 1–3999","path":"/tools/roman","input":"1999","option":""},
{"id":"extra-storage","category":"text","name":"Bytes & Storage Converter","description":"Convert bytes to decimal and binary units","path":"/tools/storage","input":"1048576","option":""},
{"id":"extra-percentage","category":"text","name":"Percentage Calculator","description":"Percentage of value, ratio and change","path":"/tools/percentage","input":"25","option":"200"},
{"id":"extra-age","category":"time","name":"Age Calculator","description":"Calendar age as of a selected date","path":"/tools/age","input":"2000-12-20","option":"2026-12-20"},
{"id":"extra-countdown","category":"time","name":"Countdown Timer","description":"Run an on-device countdown in seconds","path":"/tools/countdown","input":"60","option":""},
{"id":"extra-palette-gen","category":"frontend","name":"Color Palette Generator","description":"Generate complementary and analogous colors","path":"/tools/palette-gen","input":"#6366f1","option":""},
{"id":"extra-shades","category":"frontend","name":"Color Shade Generator","description":"Mix a color with white and black","path":"/tools/shades","input":"#635bff","option":""},
{"id":"extra-clamp","category":"frontend","name":"CSS Clamp Calculator","description":"Generate fluid CSS from min and max sizes and viewports","path":"/tools/clamp","input":"16, 32","option":"320, 1280"},
{"id":"extra-breakpoints","category":"frontend","name":"Responsive Breakpoint Generator","description":"Generate min-width media queries","path":"/tools/breakpoints","input":"480, 768, 1024, 1440","option":""},
{"id":"extra-triangle","category":"frontend","name":"CSS Triangle Generator","description":"Generate a CSS triangle","path":"/tools/triangle","input":"32","option":"#635bff"},
{"id":"extra-clip","category":"frontend","name":"CSS Clip Path Editor","description":"Generate a polygon clip path from percentage points","path":"/tools/clip","input":"50 0, 100 100, 0 100","option":""},
{"id":"extra-transform","category":"frontend","name":"CSS Transform Playground","description":"Generate translate, rotation, scale","path":"/tools/transform","input":"20, 10","option":"30, 1.2"},
{"id":"extra-type-scale","category":"frontend","name":"Typography Scale Generator","description":"Generate type scale sizes","path":"/tools/type-scale","input":"16","option":"1.25"},
{"id":"extra-aspect","category":"frontend","name":"Aspect Ratio Calculator","description":"Calculate width, height and simplified ratio","path":"/tools/aspect","input":"1920,1080","option":"800"},
{"id":"extra-meta-tags","category":"frontend","name":"HTML Meta Tag Generator","description":"Generate escaped title, description and OG tags","path":"/tools/meta-tags","input":"SYNTRA","option":"Free developer tools"},
{"id":"extra-html-format","category":"frontend","name":"HTML Formatter","description":"Format HTML using Prettier","path":"/tools/html-format","input":"<main><h1>Hello</h1><p>World</p></main>","option":""},
{"id":"extra-css-format","category":"frontend","name":"CSS Formatter","description":"Format CSS using Prettier","path":"/tools/css-format","input":"a{color:red;padding:2px}","option":""},
{"id":"extra-js-format","category":"frontend","name":"JavaScript Formatter","description":"Format JavaScript using Prettier","path":"/tools/js-format","input":"const f=(a)=>{return a+1}","option":""},
{"id":"extra-graphql-format","category":"api","name":"GraphQL Formatter","description":"Format GraphQL queries using Prettier","path":"/tools/graphql-format","input":"query{users{id name}}","option":""},
{"id":"extra-toml","category":"data","name":"TOML Converter","description":"Convert TOML to JSON or JSON to TOML","path":"/tools/toml","input":"[server]\nport = 3000","option":"toml-to-json"},
{"id":"extra-xml-format","category":"data","name":"XML Formatter","description":"Format well-formed XML while preserving text content","path":"/tools/xml-format","input":"<root><item id=\"1\"/><item>hello</item></root>","option":""},
{"id":"extra-subnet","category":"api","name":"IPv4 Subnet Calculator","description":"Calculate IPv4 network, broadcast and host range","path":"/tools/subnet","input":"192.168.1.42/24","option":""},
{"id":"extra-cidr","category":"api","name":"CIDR Range Calculator","description":"Calculate the address range and count","path":"/tools/cidr","input":"10.0.0.0/16","option":""},
{"id":"extra-ip-valid","category":"api","name":"IP Address Validator","description":"Validate IPv4 or IPv6 address literals","path":"/tools/ip-valid","input":"2001:db8::1","option":""},
{"id":"extra-semver-compare","category":"git","name":"Semantic Version Comparator","description":"Compare SemVer including prerelease identifiers","path":"/tools/semver-compare","input":"1.2.3-beta.1","option":"1.2.3"},
{"id":"extra-hmac","category":"security","name":"HMAC Generator","description":"Compute HMAC-SHA-256 with Web Crypto","path":"/tools/hmac","input":"hello","option":"secret"},
{"id":"extra-checksum","category":"security","name":"File Checksum Calculator","description":"SHA-256, SHA-384 or SHA-512 for a local file","path":"/tools/checksum","input":"SHA-256","option":""},
{"id":"extra-rot13","category":"text","name":"ROT13 Converter","description":"Apply ROT13 to Latin letters","path":"/tools/rot13","input":"Hello World","option":""},
{"id":"extra-caesar","category":"text","name":"Caesar Cipher","description":"Shift Latin letters by a signed offset","path":"/tools/caesar","input":"SYNTRA","option":"3"},
{"id":"extra-morse","category":"text","name":"Morse Code Converter","description":"Encode or decode International Morse text","path":"/tools/morse","input":"HELLO WORLD","option":"encode"},
{"id":"extra-binary-text","category":"text","name":"Binary Text Converter","description":"Encode UTF-8 bytes as binary or decode them","path":"/tools/binary-text","input":"SYNTRA","option":"encode"},
{"id":"extra-percent-inspect","category":"text","name":"Percent Encoding Inspector","description":"Inspect percent encoding and decoded values","path":"/tools/percent-inspect","input":"Hello%20world%21","option":""},
{"id":"extra-passphrase","category":"identity","name":"Passphrase Generator","description":"Generate a random passphrase from a local wordlist","path":"/tools/passphrase","input":"6","option":"-"},
{"id":"extra-crop","category":"files","name":"Image Cropper","description":"Crop a local image at x,y,width,height","path":"/tools/crop","input":"0,0,200,200","option":""},
{"id":"extra-rotate-image","category":"files","name":"Image Rotate & Flip","description":"Rotate or mirror a raster image","path":"/tools/rotate-image","input":"90","option":""},
{"id":"extra-watermark-image","category":"files","name":"Image Watermark","description":"Overlay text on a raster image","path":"/tools/watermark-image","input":"SYNTRA","option":""},
{"id":"extra-metadata","category":"files","name":"Image Metadata Viewer","description":"Read available EXIF and other image metadata","path":"/tools/metadata","input":"inspect","option":""},
{"id":"extra-strip-image","category":"files","name":"Image Metadata Remover","description":"Export raster pixels to PNG without original metadata","path":"/tools/strip-image","input":"png","option":""},
{"id":"extra-qr","category":"files","name":"QR Code Generator","description":"Encode text or URLs as a QR image","path":"/tools/qr","input":"https://example.com","option":""},
{"id":"extra-qr-read","category":"files","name":"QR Code Reader","description":"Decode a QR code from a raster image","path":"/tools/qr-read","input":"scan","option":""},
{"id":"extra-barcode","category":"files","name":"Barcode Generator","description":"Generate Code 128 barcodes as PNG","path":"/tools/barcode","input":"SYNTRA-160","option":""},
{"id":"extra-rename","category":"files","name":"Bulk File Renamer","description":"Rename selected files and download a ZIP","path":"/tools/rename","input":"asset","option":""},
{"id":"extra-zip","category":"files","name":"ZIP Archive Creator","description":"Download multiple local files as ZIP","path":"/tools/zip","input":"archive","option":""},
{"id":"extra-code-play","category":"frontend","name":"HTML/CSS/JS Playground","description":"Run local HTML, CSS and JavaScript in an isolated preview","path":"/tools/code-play","input":"<h1>Hello SYNTRA</h1><style>h1{color:#635bff}</style><script>document.querySelector('h1').textContent+='!'</script>","option":""},
{"id":"extra-mermaid","category":"frontend","name":"Mermaid Diagram Editor","description":"Render a diagram from Mermaid source","path":"/tools/mermaid","input":"flowchart TD\n A[Input] --> B[Output]","option":""},
{"id":"extra-api-request","category":"api","name":"API Request Playground","description":"Make an explicitly initiated CORS request","path":"/tools/api-request","input":"https://jsonplaceholder.typicode.com/todos/1","option":"GET"},
{"id":"extra-go-struct","category":"data","name":"JSON to Go Struct","description":"Infer a Go struct with JSON tags","path":"/tools/go-struct","input":"{\"name\":\"Ada\",\"id\":1,\"active\":true}","option":"Root"},
{"id":"extra-rust-struct","category":"data","name":"JSON to Rust Struct","description":"Infer a Rust struct with serde field aliases","path":"/tools/rust-struct","input":"{\"name\":\"Ada\",\"id\":1,\"active\":true}","option":"Root"},
{"id":"extra-java-class","category":"data","name":"JSON to Java Class","description":"Infer Java class fields from JSON","path":"/tools/java-class","input":"{\"name\":\"Ada\",\"id\":1,\"active\":true}","option":"Root"},
{"id":"extra-csharp-class","category":"data","name":"JSON to C# Class","description":"Infer C# properties with JSON names","path":"/tools/csharp-class","input":"{\"name\":\"Ada\",\"id\":1,\"active\":true}","option":"Root"},
{"id":"extra-true-tokens","category":"ai","name":"AI Model Token Counter","description":"Count tokens with a local cl100k_base or o200k_base tokenizer","path":"/tools/true-tokens","input":"Hello SYNTRA!","option":"cl100k_base"},
{"id":"extra-svg-optimize","category":"files","name":"SVG Optimizer","description":"Optimize trusted SVG markup without rendering","path":"/tools/svg-optimize","input":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"10\" height=\"10\"><rect width=\"10\" height=\"10\" fill=\"#ff0000\"/></svg>","option":""},
{"id":"extra-license-gen","category":"git","name":"License Generator","description":"Generate standard license text (MIT, BSD-3-Clause, Apache-2.0)","path":"/tools/license-gen","input":"2026 Saurabh Raj Shekhar","option":"MIT"}
] as const;

