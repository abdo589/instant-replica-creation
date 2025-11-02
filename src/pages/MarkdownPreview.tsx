import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { parseMarkdown, exportToHtml, downloadFile } from '@/lib/markdown';
import { exportToPdf } from '@/lib/pdfExport';
import { toast } from 'sonner';

const defaultMarkdown = `# Welcome to Markdown Previewer

## Features
- **Live Preview**: See your markdown rendered in real-time
- **Export Options**: Export to PDF, HTML, or plain text
- **Syntax Support**: Full markdown syntax support

### Code Example
\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

### Lists
1. First item
2. Second item
3. Third item

- Bullet point
- Another point
  - Nested point

### Blockquote
> This is a blockquote
> It can span multiple lines

### Table
| Feature | Status |
|---------|--------|
| Preview | ✅ |
| Export  | ✅ |
| Batch   | ✅ |

### Links and Images
[Visit GitHub](https://github.com)

---

**Try editing this markdown!**
`;

const MarkdownPreview: React.FC = () => {
  const [markdown, setMarkdown] = useState(defaultMarkdown);
  const [html, setHtml] = useState('');

  useEffect(() => {
    const parsed = parseMarkdown(markdown);
    setHtml(parsed);
  }, [markdown]);

  const handleExportPdf = async () => {
    try {
      toast.loading('Generating PDF...');
      await exportToPdf('markdown-preview', 'markdown-export.pdf');
      toast.success('PDF exported successfully!');
    } catch (error) {
      toast.error('Failed to export PDF');
      console.error(error);
    }
  };

  const handleExportHtml = () => {
    try {
      const htmlContent = exportToHtml(markdown, 'Markdown Export');
      downloadFile(htmlContent, 'markdown-export.html', 'text/html');
      toast.success('HTML exported successfully!');
    } catch (error) {
      toast.error('Failed to export HTML');
      console.error(error);
    }
  };

  const handleExportMarkdown = () => {
    try {
      downloadFile(markdown, 'markdown-export.md', 'text/markdown');
      toast.success('Markdown exported successfully!');
    } catch (error) {
      toast.error('Failed to export Markdown');
      console.error(error);
    }
  };

  const handleCopyHtml = () => {
    navigator.clipboard.writeText(html);
    toast.success('HTML copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Markdown Previewer</h1>
          <p className="text-gray-600">Write markdown and see it rendered in real-time</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Editor</CardTitle>
              <CardDescription>Write your markdown here</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                className="min-h-[600px] font-mono text-sm"
                placeholder="Enter your markdown..."
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>Live preview of your markdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div
                id="markdown-preview"
                className="prose prose-sm max-w-none min-h-[600px] p-4 bg-white rounded-lg border"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Export Options</CardTitle>
            <CardDescription>Export your markdown in different formats</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button onClick={handleExportPdf} variant="default">
                Export as PDF
              </Button>
              <Button onClick={handleExportHtml} variant="default">
                Export as HTML
              </Button>
              <Button onClick={handleExportMarkdown} variant="default">
                Export as Markdown
              </Button>
              <Button onClick={handleCopyHtml} variant="outline">
                Copy HTML
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Markdown Syntax Guide</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="basic">
              <TabsList>
                <TabsTrigger value="basic">Basic</TabsTrigger>
                <TabsTrigger value="advanced">Advanced</TabsTrigger>
              </TabsList>
              <TabsContent value="basic" className="space-y-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">Headers</h4>
                    <code className="block bg-gray-100 p-2 rounded"># H1<br/>## H2<br/>### H3</code>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Emphasis</h4>
                    <code className="block bg-gray-100 p-2 rounded">**bold**<br/>*italic*<br/>~~strikethrough~~</code>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Lists</h4>
                    <code className="block bg-gray-100 p-2 rounded">- Item 1<br/>- Item 2<br/>1. Numbered</code>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Links</h4>
                    <code className="block bg-gray-100 p-2 rounded">[text](url)<br/>![alt](image.jpg)</code>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="advanced" className="space-y-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">Code</h4>
                    <code className="block bg-gray-100 p-2 rounded">`inline code`<br/>```language<br/>code block<br/>```</code>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Tables</h4>
                    <code className="block bg-gray-100 p-2 rounded">| Col 1 | Col 2 |<br/>|-------|-------|<br/>| A | B |</code>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Blockquotes</h4>
                    <code className="block bg-gray-100 p-2 rounded">&gt; Quote text<br/>&gt; More quote</code>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Horizontal Rule</h4>
                    <code className="block bg-gray-100 p-2 rounded">---<br/>***<br/>___</code>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MarkdownPreview;
