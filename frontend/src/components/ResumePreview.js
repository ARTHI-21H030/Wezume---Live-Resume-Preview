import React from "react";

const ResumePreview = ({ formData }) => {
  return (

    <div className="preview-card">

      <h2>Resume Preview</h2>


    <div className="resume-card">

      <div className="resume-header">
        <div className="left-header">
          <h2>{formData.name}</h2>
        </div>

        <div className="right-header">
          <p>📧 {formData.email || ""}</p>
          <p>📞 {formData.phone || ""}</p>
        </div>
      </div>

      <hr />

      <h3>Summary</h3>
      <p>{formData.summary || ""}</p>

      <hr />

      <h3>Skills</h3>
      <ul>
         {(formData.skills || "").split(",").map((skill, index) => (
         <li key={index}>{skill}</li>
       ))}
      </ul>

      <hr />

      <h3>Experience</h3>
      <p>{formData.experience || ""}</p>

    </div>
    </div>
  );
};

export default ResumePreview;