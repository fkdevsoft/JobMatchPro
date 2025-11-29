const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

const excelFilePath = path.join(__dirname, '../database/jds.xlsx');
const databaseDir = path.dirname(excelFilePath);

// Ensure database directory exists
if (!fs.existsSync(databaseDir)) {
  fs.mkdirSync(databaseDir, { recursive: true });
}

// Initialize Excel file if it doesn't exist
function initializeExcel() {
  if (!fs.existsSync(excelFilePath)) {
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.aoa_to_sheet([
      ['ID', 'Title', 'UploadedDate', 'FileName', 'FilePath']
    ]);
    XLSX.utils.book_append_sheet(workbook, worksheet, 'JobDescriptions');
    XLSX.writeFile(workbook, excelFilePath);
  }
}

// Read all JDs from Excel
function readJDs() {
  try {
    initializeExcel();
    const workbook = XLSX.readFile(excelFilePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);
    return data;
  } catch (error) {
    console.error('Error reading Excel file:', error);
    return [];
  }
}

// Write new JD to Excel
function writeJD(jdData) {
  try {
    initializeExcel();
    const workbook = XLSX.readFile(excelFilePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);
    
    // Generate new ID
    const maxId = data.length > 0 
      ? Math.max(...data.map(row => row.ID || 0))
      : 0;
    const newId = maxId + 1;
    
    // Add new row
    const newRow = {
      ID: newId,
      Title: jdData.title,
      UploadedDate: new Date().toISOString(),
      FileName: jdData.fileName,
      FilePath: jdData.filePath
    };
    
    data.push(newRow);
    
    // Convert back to worksheet
    const newWorksheet = XLSX.utils.json_to_sheet(data);
    workbook.Sheets[sheetName] = newWorksheet;
    XLSX.writeFile(workbook, excelFilePath);
    
    return newRow;
  } catch (error) {
    console.error('Error writing to Excel file:', error);
    throw error;
  }
}

// Delete JD from Excel
function deleteJD(id) {
  try {
    initializeExcel();
    const workbook = XLSX.readFile(excelFilePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);
    
    // Find and remove the JD
    const index = data.findIndex(row => row.ID == id);
    if (index === -1) {
      return null;
    }
    
    const deletedJD = data[index];
    data.splice(index, 1);
    
    // Convert back to worksheet
    const newWorksheet = XLSX.utils.json_to_sheet(data);
    workbook.Sheets[sheetName] = newWorksheet;
    XLSX.writeFile(workbook, excelFilePath);
    
    return deletedJD;
  } catch (error) {
    console.error('Error deleting from Excel file:', error);
    throw error;
  }
}

module.exports = {
  readJDs,
  writeJD,
  deleteJD
};

