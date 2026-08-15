import { MetadataRoute } from 'next';
import { fetchAPI } from '@/lib/api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://aureon.dev'; // Base URL for production
  
  // Static routes
  const staticRoutes = ['', '/blog', '/about', '/projects'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic blog routes
  let postRoutes: any[] = [];
  try {
    const data = await fetchAPI('/posts/');
    if (data.results) {
      postRoutes = data.results.map((post: any) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.published_at || post.created_at),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      }));
    }
  } catch (error) {
    console.error("Failed to fetch posts for sitemap:", error);
  }

  return [...staticRoutes, ...postRoutes];
}
