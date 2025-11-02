# Content Tools Suite - Usage Guide

## Quick Start

The application is now built and ready to use. Access it by opening the built files in a web browser.

## Application Routes

- **Home Page**: `/` - Landing page with navigation to both tools
- **Markdown Previewer**: `/markdown` - Markdown editor with live preview
- **URL Metadata Extractor**: `/url-metadata` - URL metadata extraction tool

## Features Guide

### 1. Markdown Previewer (`/markdown`)

#### Writing Markdown
- Type or paste markdown in the left editor panel
- See real-time preview in the right panel
- Use the syntax guide at the bottom for reference

#### Supported Markdown Syntax
- **Headers**: `# H1`, `## H2`, `### H3`, etc.
- **Emphasis**: `**bold**`, `*italic*`, `~~strikethrough~~`
- **Lists**: Ordered (`1. Item`) and unordered (`- Item`)
- **Links**: `[text](url)`
- **Images**: `![alt text](image-url)`
- **Code**: Inline `` `code` `` and blocks with ` ```language `
- **Tables**: Pipe-separated tables with headers
- **Blockquotes**: `> Quote text`
- **Horizontal Rules**: `---`, `***`, or `___`

#### Export Options
1. **Export as PDF**
   - Generates a formatted PDF document
   - Preserves styling and layout
   - Handles multi-page content automatically

2. **Export as HTML**
   - Creates a standalone HTML file
   - Includes embedded CSS styling
   - Can be opened in any browser

3. **Export as Markdown**
   - Downloads the raw markdown text
   - Preserves original formatting
   - Can be edited in any text editor

4. **Copy HTML**
   - Copies rendered HTML to clipboard
   - Useful for pasting into other applications

### 2. URL Metadata Extractor (`/url-metadata`)

#### Single URL Extraction
1. Select the "Single URL" tab
2. Enter a URL (e.g., `https://example.com`)
3. Click "Extract" or press Enter
4. View extracted metadata in the results section

#### Batch URL Processing
1. Select the "Batch URLs" tab
2. Enter multiple URLs, one per line:
   ```
   https://example1.com
   https://example2.com
   https://example3.com
   ```
3. Click "Extract All"
4. Wait for processing to complete
5. View all results in card or table view

#### Extracted Metadata Fields
- **Title**: Page title (from `<title>` or Open Graph)
- **Description**: Meta description
- **Image**: Preview image (Open Graph or Twitter Card)
- **Site Name**: Website name
- **Favicon**: Site icon
- **Author**: Content author (if available)
- **Published Date**: Publication date (if available)
- **Keywords**: Meta keywords (if available)
- **Status**: Success or error indicator

#### Export Options
1. **Export as JSON**
   - Structured data format
   - Includes all extracted fields
   - Useful for programmatic processing

2. **Export as CSV**
   - Spreadsheet-compatible format
   - Includes key fields in columns
   - Can be opened in Excel, Google Sheets, etc.

3. **Copy JSON**
   - Copies JSON data to clipboard
   - Quick sharing or pasting

#### View Options
- **Card View**: Visual cards with images and detailed information
- **Table View**: Compact table format for quick scanning

## Tips and Best Practices

### Markdown Previewer
- Use the default example as a template
- Preview updates automatically as you type
- Export to PDF for sharing formatted documents
- Export to HTML for embedding in websites
- Keep markdown files for version control

### URL Metadata Extractor
- Ensure URLs include the protocol (`https://`)
- Batch processing is faster than individual requests
- Some websites may block metadata extraction
- Export results before processing new URLs
- Use JSON export for data analysis
- Use CSV export for spreadsheet work

## Troubleshooting

### Markdown Previewer Issues
- **PDF not generating**: Ensure content is visible in preview
- **Styling looks wrong**: Check markdown syntax
- **Export not working**: Check browser download permissions

### URL Metadata Extractor Issues
- **"Failed to extract metadata"**: 
  - Check if URL is accessible
  - Some sites block automated access
  - Try a different URL
- **Missing metadata**: Not all sites provide complete metadata
- **Slow processing**: Large batch sizes take longer
- **CORS errors**: Some URLs may not work due to CORS restrictions

## Browser Requirements

- Modern browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- Cookies enabled (for local storage)
- Pop-up blocker may need to allow downloads

## Privacy & Security

- All processing happens in your browser
- No data is sent to external servers (except URL fetching)
- URL metadata uses a CORS proxy for demonstration
- Markdown content stays local
- No tracking or analytics

## Keyboard Shortcuts

### Markdown Previewer
- `Ctrl/Cmd + A`: Select all text in editor
- `Ctrl/Cmd + C`: Copy selected text
- `Ctrl/Cmd + V`: Paste text
- `Tab`: Insert tab in editor

### URL Metadata Extractor
- `Enter`: Submit single URL (when input is focused)
- `Ctrl/Cmd + A`: Select all URLs in batch input
- `Ctrl/Cmd + C`: Copy selected text

## Examples

### Example Markdown
```markdown
# My Document

## Introduction
This is a **sample** document with *various* formatting.

### Features
- Easy to write
- Easy to read
- Portable format

### Code Example
` ``javascript
console.log('Hello, World!');
` ``

### Links
Visit [GitHub](https://github.com) for more.
```

### Example URLs for Testing
```
https://github.com
https://stackoverflow.com
https://dev.to
https://medium.com
https://www.wikipedia.org
```

## Support

For issues or questions:
1. Check this usage guide
2. Review the README_TOOLS.md file
3. Check browser console for errors
4. Ensure all dependencies are installed

## Version Information

- React: 18.3.1
- TypeScript: 5.5.3
- Vite: 5.4.1
- Tailwind CSS: 3.4.11
- marked: Latest
- jsPDF: Latest
- html2canvas: Latest
