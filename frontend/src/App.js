import React, { useState } from "react";
import "./App.css";

import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";

function App() {
  const [resumeId, setResumeId] = useState(1);

  const [formData, setFormData] = useState({
    name:"Enter Your Name",
    email:"MailID",
    phone:"Phone Number",
    skills:"",
    summary:"",
    experience:""
  });


  // SAVE
const saveResume = async () => {
  try {
    const response = await fetch("http://localhost:5000/resume", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();
    alert(`Saved! Your Resume ID is ${data.id}`);
  }
   catch (error) {
    console.error(error);
    alert("Backend not running!");
  }
};

//Load 

const loadResume = async () => {
  try {
    const response = await fetch(`http://localhost:5000/resume/${resumeId}`);
    const data = await response.json();

    if (data) {
      setFormData(data);
    } else {
      alert("No resume found");
    }
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div>
      <header className="header">
        <h1>Wezume - Live Resume Preview </h1>
      </header>

      <div className="container">
        <div className="left">
          <ResumeForm 
            formData={formData} 
            setFormData={setFormData}
            saveResume={saveResume}
            loadResume={loadResume} 
            resumeId={resumeId}
            setResumeId={setResumeId}
          />
        </div>

        <div className="right">
          <ResumePreview formData={formData} />
        </div>
      </div>
    </div>
  );
}

export default App;