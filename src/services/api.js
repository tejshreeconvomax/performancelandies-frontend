const BASE_URL = (process.env.REACT_APP_API_URL || '').replace(/\/+$/, '');
const TIMEOUT = 20000;
const KEEP_FOR = 60000;

// Answers of the last minute, and requests under way: asking for the same
// thing twice sends one request.
const answers = new Map();

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function messageFor(status) {
  if (status === 404) return 'We could not find what you are looking for.';
  if (status === 429) return 'Too many requests. Please wait a minute and try again.';
  return 'Something went wrong on our side. Please try again in a moment.';
}

/** { a: 1, b: ['x', 'y'], c: '' } => "?a=1&b=x%2Cy" */
export function toQuery(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([name, value]) => {
    const text = Array.isArray(value) ? value.join(',') : value;
    if (text !== undefined && text !== null && text !== '' && text !== false) query.set(name, text === true ? '1' : text);
  });
  const result = query.toString();
  return result ? `?${result}` : '';
}

async function request(path) {
  if (!BASE_URL) throw new ApiError('The shop is not set up yet: REACT_APP_API_URL is missing.');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);
  try {
    const response = await fetch(`${BASE_URL}${path}`, { headers: { Accept: 'application/json' }, signal: controller.signal });
    if (!response.ok) throw new ApiError(messageFor(response.status), response.status);
    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError('We could not reach the shop. Check your connection and try again.');
  } finally {
    clearTimeout(timer);
  }
}

export function get(path, params) {
  const url = path + toQuery(params);
  const known = answers.get(url);
  if (known && Date.now() - known.at < KEEP_FOR) return known.answer;

  const answer = request(url);
  answers.set(url, { at: Date.now(), answer });
  answer.catch(() => answers.delete(url));
  return answer;
}

export function clearApiCache() {
  answers.clear();
}
