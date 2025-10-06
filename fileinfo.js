// Import the path module
const path = require('path');

// Function to extract file info
function getFileInfo(filePath) {
  try {
    if (!filePath) {
      return { error: 'No file path provided!' };
    }

    return {
      fileName: path.basename(filePath),
      extension: path.extname(filePath),
      directory: path.dirname(filePath),
    };
  } catch (error) {
    return { error: 'Invalid file path!' };
  }
}

// Export the function
module.exports = getFileInfo;
