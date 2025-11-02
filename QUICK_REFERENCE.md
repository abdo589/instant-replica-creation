# Quick Reference Card

## 🚀 Application Routes

| Route | Tool | Purpose |
|-------|------|---------|
| `/` | Home | Landing page with navigation |
| `/markdown` | Markdown Previewer | Edit and export markdown |
| `/url-metadata` | URL Metadata Extractor | Extract URL metadata |

## 📝 Markdown Previewer

### Export Options
- **PDF** → Formatted document
- **HTML** → Standalone file with CSS
- **Markdown** → Raw .md file
- **Copy HTML** → To clipboard

### Supported Syntax
```markdown
# Headers (H1-H6)
**bold** *italic* ~~strikethrough~~
- Lists (ordered/unordered)
[links](url) and ![images](url)
`inline code` and ```code blocks```
| Tables | With | Pipes |
> Blockquotes
---
```

## 🔗 URL Metadata Extractor

### Processing Modes
- **Single URL** → One URL at a time
- **Batch URLs** → Multiple URLs (one per line)

### Extracted Data
- Title, Description, Images
- Open Graph & Twitter Cards
- Author, Date, Keywords
- Site Name, Favicon

### Export Options
- **JSON** → Structured data
- **CSV** → Spreadsheet format
- **Copy JSON** → To clipboard

### View Modes
- **Card View** → Visual with images
- **Table View** → Compact list

## 🎨 UI Features

### Notifications
- ✅ Success messages (green)
- ❌ Error messages (red)
- ⏳ Loading indicators

### Status Badges
- **Success** → Green badge
- **Error** → Red badge

## ⌨️ Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Select All | `Ctrl/Cmd + A` |
| Copy | `Ctrl/Cmd + C` |
| Paste | `Ctrl/Cmd + V` |
| Submit URL | `Enter` (in input) |

## 📦 Export Formats

### Markdown Tool
| Format | Extension | Use Case |
|--------|-----------|----------|
| PDF | `.pdf` | Sharing documents |
| HTML | `.html` | Web embedding |
| Markdown | `.md` | Version control |

### URL Tool
| Format | Extension | Use Case |
|--------|-----------|----------|
| JSON | `.json` | Data processing |
| CSV | `.csv` | Spreadsheets |

## 🔧 Common Tasks

### Export Markdown as PDF
1. Write markdown in editor
2. Preview in right panel
3. Click "Export as PDF"
4. Save file

### Batch Process URLs
1. Go to URL Metadata tool
2. Select "Batch URLs" tab
3. Enter URLs (one per line)
4. Click "Extract All"
5. Export results

### Copy Metadata to Clipboard
1. Extract URL metadata
2. Click "Copy JSON"
3. Paste anywhere

## 💡 Tips

### Markdown
- Use preview to check formatting
- Export to HTML for websites
- Keep .md files for editing

### URL Metadata
- Include `https://` in URLs
- Batch is faster than single
- Export before new extraction
- Some sites may block access

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| PDF not generating | Check preview renders |
| URL extraction fails | Verify URL is accessible |
| Export not working | Check browser permissions |
| Missing metadata | Not all sites provide data |

## 📚 Documentation Files

- `README_TOOLS.md` → Technical details
- `USAGE_GUIDE.md` → Detailed instructions
- `PROJECT_SUMMARY.md` → Project overview
- `QUICK_REFERENCE.md` → This file

## 🎯 Quick Start

1. **Open application** in browser
2. **Choose tool** from home page
3. **Enter content** or URLs
4. **Export results** in desired format

---

**Built with**: React + TypeScript + Vite + Tailwind CSS
