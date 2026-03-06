import { useState } from "react";
import TimeTableUpload from "../components/timetableUpload.jsx";
import {parseTimetable} from "../utils/parser.js";

function Home() {
    const [timetableData, setTimetableData] = useState([]);
    const handleFileUpload = (file) => {
        console.log("File received in parent:", file);
        parseTimetable(file)
    }
    return(
        <div>
            <h1>Welcome to the TimeTable Parser</h1>
            <TimeTableUpload onFileUpload={handleFileUpload}/>
        </div>
    )
}

export default Home