// Import the url module
const url = require('url');
const querystring = require('querystring'); // to parse query params

// Function to parse a full URL
function parseUrl(fullUrl) {
  try {
    if (!fullUrl) {
      return { error: 'No URL provided!' };
    }

    const parsedUrl = new URL(fullUrl); // modern way

    // Parse query params as object
    const queryParams = Object.fromEntries(parsedUrl.searchParams.entries());

    return {
      hostname: parsedUrl.hostname,
      pathname: parsedUrl.pathname,
      query: queryParams,
    };
  } catch (error) {
    return { error: 'Invalid URL format!' };
  }
}

// Export the function
module.exports = parseUrl;
