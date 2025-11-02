export interface UrlMetadata {
  url: string;
  title?: string;
  description?: string;
  image?: string;
  favicon?: string;
  siteName?: string;
  author?: string;
  publishedDate?: string;
  keywords?: string[];
  status: 'success' | 'error';
  error?: string;
}

export const extractMetadata = async (url: string): Promise<UrlMetadata> => {
  try {
    // Validate URL
    const urlObj = new URL(url);
    
    // Use a CORS proxy for fetching metadata
    // In production, this should be handled by a backend service
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
    
    const response = await fetch(proxyUrl);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    const html = data.contents;
    
    // Parse HTML to extract metadata
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    
    // Extract various metadata
    const getMetaContent = (name: string): string | undefined => {
      const meta = doc.querySelector(`meta[name="${name}"], meta[property="${name}"]`);
      return meta?.getAttribute('content') || undefined;
    };
    
    const title = 
      getMetaContent('og:title') || 
      getMetaContent('twitter:title') || 
      doc.querySelector('title')?.textContent || 
      undefined;
    
    const description = 
      getMetaContent('og:description') || 
      getMetaContent('twitter:description') || 
      getMetaContent('description') || 
      undefined;
    
    const image = 
      getMetaContent('og:image') || 
      getMetaContent('twitter:image') || 
      undefined;
    
    const siteName = getMetaContent('og:site_name') || urlObj.hostname;
    
    const author = getMetaContent('author') || getMetaContent('article:author');
    
    const publishedDate = 
      getMetaContent('article:published_time') || 
      getMetaContent('datePublished');
    
    const keywordsStr = getMetaContent('keywords');
    const keywords = keywordsStr ? keywordsStr.split(',').map(k => k.trim()) : undefined;
    
    // Get favicon
    const faviconLink = doc.querySelector('link[rel="icon"], link[rel="shortcut icon"]');
    const favicon = faviconLink?.getAttribute('href') || `${urlObj.origin}/favicon.ico`;
    
    return {
      url,
      title,
      description,
      image,
      favicon: favicon.startsWith('http') ? favicon : `${urlObj.origin}${favicon}`,
      siteName,
      author,
      publishedDate,
      keywords,
      status: 'success',
    };
  } catch (error) {
    return {
      url,
      status: 'error',
      error: error instanceof Error ? error.message : 'Failed to extract metadata',
    };
  }
};

export const extractBatchMetadata = async (urls: string[]): Promise<UrlMetadata[]> => {
  const promises = urls.map(url => extractMetadata(url));
  return Promise.all(promises);
};

export const exportToJson = (data: UrlMetadata[]): string => {
  return JSON.stringify(data, null, 2);
};

export const exportToCsv = (data: UrlMetadata[]): string => {
  const headers = ['URL', 'Title', 'Description', 'Image', 'Site Name', 'Author', 'Status', 'Error'];
  const rows = data.map(item => [
    item.url,
    item.title || '',
    item.description || '',
    item.image || '',
    item.siteName || '',
    item.author || '',
    item.status,
    item.error || '',
  ]);
  
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(',')),
  ].join('\n');
  
  return csvContent;
};
