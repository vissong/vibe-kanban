/**
 * Base path utilities for deploying behind a reverse proxy with a subdirectory.
 *
 * Configure via VITE_BASE_PATH environment variable (e.g., "/vibe-kanban").
 * When not set or empty, defaults to root deployment.
 */

/**
 * Get the normalized base path from environment.
 * Returns empty string for root deployment, or the path without trailing slash.
 */
export function getBasePath(): string {
  const basePath = import.meta.env.VITE_BASE_PATH || '';
  if (!basePath) return '';

  // Ensure it starts with / and doesn't end with /
  let normalized = basePath.startsWith('/') ? basePath : `/${basePath}`;
  if (normalized.endsWith('/')) {
    normalized = normalized.slice(0, -1);
  }
  return normalized;
}

/**
 * Prepend base path to an API path.
 * @param path - API path starting with / (e.g., "/api/projects")
 */
export function apiPath(path: string): string {
  const base = getBasePath();
  return `${base}${path}`;
}

/**
 * Construct a WebSocket URL with base path.
 * @param path - WebSocket path starting with / (e.g., "/api/terminal/ws")
 */
export function wsPath(path: string): string {
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const host = window.location.host;
  return `${protocol}//${host}${apiPath(path)}`;
}

/**
 * Construct a full URL (for OAuth callbacks, etc.).
 * @param path - Path starting with / (e.g., "/api/auth/handoff/complete")
 */
export function fullUrl(path: string): string {
  return `${window.location.origin}${apiPath(path)}`;
}
