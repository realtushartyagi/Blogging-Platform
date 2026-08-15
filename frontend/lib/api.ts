/**
 * Base API client for Aureon frontend.
 * This client ensures credentials (HttpOnly cookies) are sent with every request,
 * which is critical for our JWT implementation.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export async function fetchAPI(
  endpoint: string,
  options: RequestInit = {}
) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  // Ensure cookies (access_token, refresh_token) are sent with requests to backend
  const fetchOptions: RequestInit = {
    ...options,
    headers,
    credentials: 'include',
  };

  const response = await fetch(url, fetchOptions);

  // Parse JSON response
  let data;
  try {
    data = await response.json();
  } catch (error) {
    // Some responses (e.g. 204 No Content) might not have JSON bodies
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.message || `API Error: ${response.status} ${response.statusText}`);
  }

  return data;
}
