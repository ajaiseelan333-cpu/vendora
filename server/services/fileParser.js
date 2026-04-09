const fs = require('fs');
const pdfParse = require('pdf-parse');
const xlsx = require('xlsx');

const parsePDF = async (filePath) => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const data = await pdfParse(dataBuffer);
        return data.text;
    } catch (error) {
        console.error("Error parsing PDF:", error);
        throw new Error("Failed to parse PDF");
    }
};

const parseExcel = async (filePath) => {
    try {
        const workbook = xlsx.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const data = xlsx.utils.sheet_to_json(sheet, { header: 1 });
        
        // Convert array of arrays to a string representation
        return data.map(row => row.join(', ')).join('\n');
    } catch (error) {
        console.error("Error parsing Excel:", error);
        throw new Error("Failed to parse Excel");
    }
};

const parseFile = async (filePath, mimetype) => {
    if (mimetype === 'application/pdf') {
        return await parsePDF(filePath);
    } else if (
        mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || 
        mimetype === 'application/vnd.ms-excel'
    ) {
        return await parseExcel(filePath);
    } else {
        // Fallback for other document types: try basic text reading
        try {
            return fs.readFileSync(filePath, 'utf8');
        } catch (error) {
             throw new Error(`Unsupported file type: ${mimetype}`);
        }
    }
};

module.exports = {
    parsePDF,
    parseExcel,
    parseFile
};
