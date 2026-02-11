import { API_BASE_URL, API_TOKEN } from '../utils/constants';

const headers = {
  'Authorization': `Bearer ${API_TOKEN}`,
  'Content-Type': 'application/json',
};

async function fetchAPI(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: { ...headers, ...options.headers },
  });
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  return response.json();
}

export function getBooks() {
  return fetchAPI('/books');
}

export function getBook(abbrev) {
  return fetchAPI(`/books/${abbrev}`);
}

export function getChapter(version, abbrev, chapter) {
  return fetchAPI(`/verses/${version}/${abbrev}/${chapter}`);
}

export function getVerse(version, abbrev, chapter, number) {
  return fetchAPI(`/verses/${version}/${abbrev}/${chapter}/${number}`);
}

export function getRandomVerse(version) {
  return fetchAPI(`/verses/${version}/random`);
}

export function getRandomVerseFromBook(version, abbrev) {
  return fetchAPI(`/verses/${version}/${abbrev}/random`);
}

export function searchVerses(version, search) {
  return fetchAPI('/verses/search', {
    method: 'POST',
    body: JSON.stringify({ version, search }),
  });
}

export function getVersions() {
  return fetchAPI('/versions');
}
