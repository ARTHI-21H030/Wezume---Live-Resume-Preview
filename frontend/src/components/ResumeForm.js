import React from "react";

const ResumeForm = ({ formData, setFormData, saveResume, loadResume, resumeId, setResumeId }) => {
  return (
    <div className="form-card">
      <h2>Resume Form</h2>

      <div className="form-row">
        <label>Name</label>
        <input type="text" placeholder="Enter Your Name"
          onChange={(e)=>setFormData({...formData, name:e.target.value})}
        />
      </div>

      <div className="form-row">
        <label>Email</label>
        <input type="email" placeholder="Enter your Primary MailID"
          onChange={(e)=>setFormData({...formData, email:e.target.value})}
        />
      </div>

      <div className="form-row">
        <label>Phone</label>
        <input type="text" placeholder="Enter your Mobile Number"
          onChange={(e)=>setFormData({...formData, phone:e.target.value})}
        />
      </div>

      <div className="form-row">
        <label>Summary</label>
        <textarea
          onChange={(e)=>setFormData({...formData, summary:e.target.value})}
        />
      </div>

      <div className="form-row">
        <label>Skills</label>
        <textarea
          onChange={(e)=>setFormData({...formData, skills:e.target.value})}
        />
      </div>

      <div className="form-row">
        <label>Experience</label>
       <textarea
  placeholder={`Company Name - Designation (Duration)
Example: Infosys - Software Engineer (Jan 2022 - Dec 2023)

Description:
Worked on frontend development using React...
`}
  onChange={(e)=>setFormData({...formData, experience:e.target.value})}
/>
      </div>

     <button onClick={saveResume}>Save Resume</button>
     <br></br>
     <br></br>

     <div className="load-section">
     <input
  type="number"
  min="1"
  placeholder="Enter Resume ID"
  value={resumeId}
  onChange={(e) => setResumeId(e.target.value)}
/>
     <button onClick={loadResume}>Load Resume</button>
     </div>

    </div>
  );
};

export default ResumeForm;