import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { extractMetadata, extractBatchMetadata, exportToJson, exportToCsv, UrlMetadata } from '@/lib/urlMetadata';
import { downloadFile } from '@/lib/markdown';
import { toast } from 'sonner';

const UrlMetadataExtractor: React.FC = () => {
  const [singleUrl, setSingleUrl] = useState('');
  const [batchUrls, setBatchUrls] = useState('');
  const [results, setResults] = useState<UrlMetadata[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSingleExtract = async () => {
    if (!singleUrl.trim()) {
      toast.error('Please enter a URL');
      return;
    }

    setLoading(true);
    try {
      const metadata = await extractMetadata(singleUrl.trim());
      setResults([metadata]);
      if (metadata.status === 'success') {
        toast.success('Metadata extracted successfully!');
      } else {
        toast.error(`Failed to extract metadata: ${metadata.error}`);
      }
    } catch (error) {
      toast.error('Failed to extract metadata');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleBatchExtract = async () => {
    const urls = batchUrls
      .split('\n')
      .map(url => url.trim())
      .filter(url => url.length > 0);

    if (urls.length === 0) {
      toast.error('Please enter at least one URL');
      return;
    }

    setLoading(true);
    try {
      toast.loading(`Processing ${urls.length} URLs...`);
      const metadata = await extractBatchMetadata(urls);
      setResults(metadata);
      const successCount = metadata.filter(m => m.status === 'success').length;
      toast.success(`Processed ${urls.length} URLs (${successCount} successful)`);
    } catch (error) {
      toast.error('Failed to process URLs');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportJson = () => {
    if (results.length === 0) {
      toast.error('No results to export');
      return;
    }
    const json = exportToJson(results);
    downloadFile(json, 'url-metadata.json', 'application/json');
    toast.success('Exported to JSON!');
  };

  const handleExportCsv = () => {
    if (results.length === 0) {
      toast.error('No results to export');
      return;
    }
    const csv = exportToCsv(results);
    downloadFile(csv, 'url-metadata.csv', 'text/csv');
    toast.success('Exported to CSV!');
  };

  const handleCopyJson = () => {
    if (results.length === 0) {
      toast.error('No results to copy');
      return;
    }
    const json = exportToJson(results);
    navigator.clipboard.writeText(json);
    toast.success('JSON copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">URL Metadata Extractor</h1>
          <p className="text-gray-600">Extract metadata from URLs including title, description, images, and more</p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Extract Metadata</CardTitle>
            <CardDescription>Enter a single URL or multiple URLs for batch processing</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="single">
              <TabsList className="mb-4">
                <TabsTrigger value="single">Single URL</TabsTrigger>
                <TabsTrigger value="batch">Batch URLs</TabsTrigger>
              </TabsList>

              <TabsContent value="single">
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      type="url"
                      placeholder="https://example.com"
                      value={singleUrl}
                      onChange={(e) => setSingleUrl(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSingleExtract()}
                      className="flex-1"
                    />
                    <Button onClick={handleSingleExtract} disabled={loading}>
                      {loading ? 'Extracting...' : 'Extract'}
                    </Button>
                  </div>
                  <p className="text-sm text-gray-500">
                    Enter a URL to extract its metadata (title, description, images, etc.)
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="batch">
                <div className="space-y-4">
                  <Textarea
                    placeholder="https://example1.com&#10;https://example2.com&#10;https://example3.com"
                    value={batchUrls}
                    onChange={(e) => setBatchUrls(e.target.value)}
                    className="min-h-[200px] font-mono text-sm"
                  />
                  <Button onClick={handleBatchExtract} disabled={loading}>
                    {loading ? 'Processing...' : 'Extract All'}
                  </Button>
                  <p className="text-sm text-gray-500">
                    Enter one URL per line to process multiple URLs at once
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {results.length > 0 && (
          <>
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Results ({results.length})</CardTitle>
                <CardDescription>Extracted metadata from URLs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex flex-wrap gap-2">
                  <Button onClick={handleExportJson} variant="default">
                    Export as JSON
                  </Button>
                  <Button onClick={handleExportCsv} variant="default">
                    Export as CSV
                  </Button>
                  <Button onClick={handleCopyJson} variant="outline">
                    Copy JSON
                  </Button>
                </div>

                <div className="space-y-4">
                  {results.map((result, index) => (
                    <Card key={index} className={result.status === 'error' ? 'border-red-200' : ''}>
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          {result.image && result.status === 'success' && (
                            <img
                              src={result.image}
                              alt={result.title || 'Preview'}
                              className="w-32 h-32 object-cover rounded-lg"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                              }}
                            />
                          )}
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge variant={result.status === 'success' ? 'default' : 'destructive'}>
                                {result.status}
                              </Badge>
                              {result.siteName && (
                                <span className="text-sm text-gray-500">{result.siteName}</span>
                              )}
                            </div>
                            
                            <h3 className="text-lg font-semibold">
                              {result.title || 'No title'}
                            </h3>
                            
                            <p className="text-sm text-gray-600 line-clamp-2">
                              {result.description || 'No description'}
                            </p>
                            
                            <a
                              href={result.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-blue-600 hover:underline break-all"
                            >
                              {result.url}
                            </a>
                            
                            {result.error && (
                              <p className="text-sm text-red-600">Error: {result.error}</p>
                            )}
                            
                            {result.author && (
                              <p className="text-sm text-gray-500">Author: {result.author}</p>
                            )}
                            
                            {result.publishedDate && (
                              <p className="text-sm text-gray-500">
                                Published: {new Date(result.publishedDate).toLocaleDateString()}
                              </p>
                            )}
                            
                            {result.keywords && result.keywords.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {result.keywords.slice(0, 5).map((keyword, i) => (
                                  <Badge key={i} variant="secondary" className="text-xs">
                                    {keyword}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Table View</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Status</TableHead>
                        <TableHead>URL</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Site Name</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {results.map((result, index) => (
                        <TableRow key={index}>
                          <TableCell>
                            <Badge variant={result.status === 'success' ? 'default' : 'destructive'}>
                              {result.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="max-w-xs truncate">
                            <a
                              href={result.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline"
                            >
                              {result.url}
                            </a>
                          </TableCell>
                          <TableCell className="max-w-xs truncate">{result.title || '-'}</TableCell>
                          <TableCell className="max-w-xs truncate">{result.description || '-'}</TableCell>
                          <TableCell>{result.siteName || '-'}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>What Metadata Can Be Extracted?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Basic Information</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  <li>Page Title</li>
                  <li>Meta Description</li>
                  <li>Site Name</li>
                  <li>Favicon</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Open Graph Data</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  <li>OG Title & Description</li>
                  <li>OG Images</li>
                  <li>Twitter Card Data</li>
                  <li>Article Metadata</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Content Information</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  <li>Author Information</li>
                  <li>Published Date</li>
                  <li>Keywords</li>
                  <li>Content Type</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Export Formats</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  <li>JSON (structured data)</li>
                  <li>CSV (spreadsheet)</li>
                  <li>Copy to clipboard</li>
                  <li>Batch processing</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UrlMetadataExtractor;
