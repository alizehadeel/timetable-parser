import { useState } from "react";
import React from "react";

function TimeTableUpload({onFileUpload}) {
    const [file, setFile] = useState(null);
    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    }
    const handleUpload = () => {
        if(!file) {
            alert('Please upload the file')
            return;
        }

        console.log('Uploading file:', file);
        if(onFileUpload) {
            onFileUpload(file);
        }
    }
    return(
        <div>
            <h2>Upload TimeTable</h2>
            <input type='file' 
            accept='.csv, .xlsx'
            onChange={handleFileChange} />{/*This is just a refernce, not function call  */}
            {file && <p>Selected File: {file.name}</p>}{/* Conditional rendering, condition followd by what to render if true */}
            <button onClick={handleUpload}>Upload</button>
        </div>
    )

}
export default TimeTableUpload
{/*  */}