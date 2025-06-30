# Public Assets

This folder contains static assets that will be served directly by the web server.

## Bahrain Market Report

To enable the download functionality, please add your Bahrain Market Report PDF file here:

**File name:** `bahrain-market-report-2024.pdf`

**Location:** `/public/bahrain-market-report-2024.pdf`

## How it works

1. When users submit the early access form, they'll be redirected to a download page
2. The download page will automatically trigger a download of the PDF file
3. The file will be downloaded with the name: `Bahrain-Market-Report-2024-2025.pdf`

## Alternative: External Link

If you prefer to host the PDF elsewhere (like Google Drive, Dropbox, etc.), you can modify the `handleDownloadReport` function in `src/App.tsx` to redirect to an external URL instead of downloading a local file.

Example:
```javascript
const handleDownloadReport = () => {
  window.open('https://your-external-url.com/bahrain-report.pdf', '_blank');
};
``` 