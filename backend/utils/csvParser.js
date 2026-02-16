const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

const parseCSVFile = (filePath) => {
  return new Promise((resolve, reject) => {
    const employees = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        if (row.email && row.name) {
          employees.push({
            name: row.name.trim(),
            email: row.email.trim().toLowerCase(),
          });
        }
      })
      .on('end', () => {
        resolve(employees);
      })
      .on('error', (error) => {
        reject(error);
      });
  });
};

module.exports = { parseCSVFile };
