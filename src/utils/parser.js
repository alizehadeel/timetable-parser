import * as XLSX from "xlsx";

function parseTimetable(file) {
    return new Promise((res, rej) => {
        const reader = new FileReader(); {/*FileReader lets you read the contents of a file*/}

        reader.onload = (e) => { {/*When the file is successfully read, this function will be called with the event object e*/}
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const sheet = workbook.Sheets['CS'];
            const jsonData = XLSX.utils.sheet_to_json(sheet, { defval: '', range:1 });
            console.log("Parsed rows:", jsonData);
            res(jsonData);
            {/*The result of reading the file i.e. content is stored in e.target.result.
                Uint8Array: byte array
                read: It takes binary data and returns a workbook object, and type tells it that data is a byte array
                workbook contains:
                workbook.SheetNames → array of sheet names in the Excel file
                workbook.Sheets → object where each sheet name maps to its sheet data */}
        };
        reader.onerror = (err) => {
            console.error('Error reading file:', err);
            rej(err);
        }   
        reader.readAsArrayBuffer(file); {/*This method reads the contents of the specified Blob or File. When the read operation is finished, the readyState becomes DONE, and the loadend event is triggered. At that time, the result attribute contains the contents of the file as an ArrayBuffer.*/}
    })
}

export {parseTimetable}