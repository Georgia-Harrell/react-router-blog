/*
  Dev.to API helper functions

  Keeps network requests separate from UI components.
  This makes components easier to read and reuse.
*/

const devTo_Api_URL = "https://dev.to/api/articles";

/*
  Parameters:
  - perPage: number of articles to request
  - top: number of "top" articles

  Returns:
  - Array of article objects
*/

export async function fetchDevToPosts(perPage = 30, top = 7) {
  const response = await fetch(`${devTo_Api_URL}?per_page=${perPage}&top=${top}`);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}