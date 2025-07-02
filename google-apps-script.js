// Google Apps Script to handle form submissions
// Deploy this as a web app and use the URL in your form

function doPost(e) {
  // Handle CORS preflight requests
  if (e.parameter.method === 'OPTIONS') {
    return ContentService
      .createTextOutput('')
      .setMimeType(ContentService.MimeType.TEXT)
      .setHeader('Access-Control-Allow-Origin', '*')
      .setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
      .setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  
  try {
    // Get the form data
    const formData = e.parameter;
    const email = formData.email;
    const company = formData.company;
    const industry = formData.industry;
    const timestamp = new Date().toISOString();
    
    // Get the spreadsheet by ID (replace with your actual spreadsheet ID)
    const spreadsheetId = '1_nXnki91BqKHUeImMg9MrTYV4b-x9G9mDf26oMQ-rqg';
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheet = spreadsheet.getActiveSheet();
    
    // Add headers if they don't exist
    const headers = ['Timestamp', 'Email', 'Company', 'Industry'];
    const lastRow = sheet.getLastRow();
    
    if (lastRow === 0) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }
    
    // Add the new row
    const newRow = [timestamp, email, company, industry];
    sheet.getRange(lastRow + 1, 1, 1, newRow.length).setValues([newRow]);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ success: true, message: 'Form submitted successfully' }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader('Access-Control-Allow-Origin', '*');
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader('Access-Control-Allow-Origin', '*');
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput('TenderScope Form Handler is running!')
    .setMimeType(ContentService.MimeType.TEXT);
}

// Optional: Add headers to your sheet
function setupSheet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.getRange(1, 1, 1, 4).setValues([['Timestamp', 'Email', 'Company', 'Industry']]);
} 