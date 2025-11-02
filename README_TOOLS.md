# Content Tools Suite

A professional web application featuring a Markdown Previewer and URL Metadata Extractor with export capabilities and batch processing support.

## Features

### 🎨 Markdown Previewer
- **Live Preview**: Real-time markdown rendering as you type
- **Export Options**: 
  - Export to PDF
  - Export to HTML (standalone file with styling)
  - Export to Markdown (.md file)
  - Copy HTML to clipboard
- **Full Markdown Support**: 
  - Headers, lists, tables
  - Code blocks with syntax highlighting
  - Blockquotes, links, images
  - Horizontal rules and more
- **Syntax Guide**: Built-in reference for markdown syntax

### 🔗 URL Metadata Extractor
- **Single URL Processing**: Extract metadata from individual URLs
- **Batch Processing**: Process multiple URLs simultaneously
- **Comprehensive Metadata Extraction**:
  - Page title and description
  - Open Graph metadata
  - Twitter Card data
  - Site name and favicon
  - Author information
  - Published dates
  - Keywords
  - Preview images
- **Export Options**:
  - Export to JSON
  - Export to CSV
  - Copy JSON to clipboard
- **Visual Results**: Card view and table view for extracted data

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI)
- **Routing**: React Router v6
- **Markdown**: marked + DOMPurify
- **PDF Export**: html2canvas + jsPDF
- **State Management**: React Hooks

## Installation

```bash
# Install dependencies
npm install

# Run development server (if needed for testing)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage

### Markdown Previewer

1. Navigate to `/markdown` or click "Open Markdown Previewer" from the home page
2. Type or paste your markdown in the editor (left panel)
3. See the live preview in the right panel
4. Use the export buttons to:
   - Generate a PDF of your rendered markdown
   - Download as a standalone HTML file
   - Download the raw markdown file
   - Copy the HTML to clipboard

### URL Metadata Extractor

1. Navigate to `/url-metadata` or click "Open URL Metadata Extractor" from the home page
2. Choose between:
   - **Single URL**: Enter one URL and click "Extract"
   - **Batch URLs**: Enter multiple URLs (one per line) and click "Extract All"
3. View results in card view or table view
4. Export results:
   - Download as JSON for programmatic use
   - Download as CSV for spreadsheet applications
   - Copy JSON to clipboard

## Project Structure

```
src/
├── components/
│   └── ui/              # shadcn/ui components
├── lib/
│   ├── markdown.ts      # Markdown parsing and export utilities
│   ├── urlMetadata.ts   # URL metadata extraction utilities
│   └── pdfExport.ts     # PDF generation utilities
├── pages/
│   ├── Home.tsx         # Landing page
│   ├── MarkdownPreview.tsx  # Markdown editor and preview
│   ├── UrlMetadata.tsx  # URL metadata extractor
│   └── NotFound.tsx     # 404 page
└── App.tsx              # Main app with routing
```

## Key Features Implementation

### Markdown Processing
- Uses `marked` library for parsing markdown to HTML
- `DOMPurify` sanitizes HTML output for security
- Custom HTML template with embedded CSS for exports

### URL Metadata Extraction
- Fetches URL content via CORS proxy (allorigins.win)
- Parses HTML using DOMParser
- Extracts Open Graph, Twitter Card, and standard meta tags
- Handles errors gracefully with status indicators

### PDF Export
- Uses `html2canvas` to capture rendered content
- `jsPDF` generates multi-page PDFs
- Handles content overflow across pages

### Batch Processing
- Processes multiple URLs concurrently using Promise.all
- Displays progress and success/error counts
- Exports all results in structured formats

## Export Formats

### Markdown Exports
- **PDF**: Rendered markdown as a formatted PDF document
- **HTML**: Standalone HTML file with embedded CSS
- **Markdown**: Raw markdown text file

### URL Metadata Exports
- **JSON**: Structured data with all extracted fields
- **CSV**: Spreadsheet-compatible format with key fields

## Browser Compatibility

- Modern browsers with ES6+ support
- Chrome, Firefox, Safari, Edge (latest versions)
- Requires JavaScript enabled

## Notes

- URL metadata extraction uses a CORS proxy for demonstration
- In production, implement a backend service for URL fetching
- PDF generation works best with standard content sizes
- Large images may affect PDF generation performance

## Future Enhancements

- Custom markdown themes
- Syntax highlighting for code blocks
- Direct URL fetching (backend service)
- More export formats (Word, RTF)
- Markdown templates
- URL metadata caching
- Bulk URL import from file

## License

This project is built with open-source technologies and follows their respective licenses.
