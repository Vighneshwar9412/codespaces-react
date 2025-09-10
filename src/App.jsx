import React from "react";

// Sample data could be imported from a JSON or API in real projects

const resumeData = {
  name: "vaishnav pb",
  title: "CALLIBRATION ENGINEER",
  contact: {
    email: "vaishnav@example.com",
    phone: "+91 98765 43210",
    linkedin: "linkedin.com/in/vaishnav"
  },
  about:
    "Develop, test, and maintain calibration methods and equipment in line with technical standards.",
  skills: ["Fluke MET/CAL", "Beamex CMX", "MATLAB", "Python", "HTML", ""],
  experience: [
    {
      company: "Tech Solutions Inc.",
      role: "Senior Developer",
      duration: "Jan 2022 - Present",
      description:
        "Lead web app development, improving application performance and mentoring junior developers."
    },
    {
      company: "Web Creators",
      role: "Frontend Developer",
      duration: "Jun 2020 - Dec 2021",
      description:
        "Built responsive user interfaces and worked closely with designers to deliver high-fidelity products."
    }
  ],
  education: [
    {
      degree: "B.Tech in INSTRUMENTATION ENGINEERING",
      institution: "ABC University",
      duration: "2016 - 2020"
    }
  ]
};

function App() {
  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <h1>{resumeData.name}</h1>
        <h3>{resumeData.title}</h3>
        <p>
          Email: {resumeData.contact.email} | Phone: {resumeData.contact.phone} |{" "}
          <a href={`https://${resumeData.contact.linkedin}`} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </p>
      </header>

      {/* About Me */}
      <section style={styles.section}>
        <h2>About Me</h2>
        <p>{resumeData.about}</p>
      </section>

      {/* Skills */}
      <section style={styles.section}>
        <h2>Skills</h2>
        <ul style={styles.skillsList}>
          {resumeData.skills.map((skill, index) => (
            <li key={index} style={styles.skillItem}>
              {skill}
            </li>
          ))}
        </ul>
      </section>

      {/* Experience */}
      <section style={styles.section}>
        <h2>Experience</h2>
        {resumeData.experience.map((job, index) => (
          <div key={index} style={styles.job}>
            <h3>{job.role} - {job.company}</h3>
            <small>{job.duration}</small>
            <p>{job.description}</p>
          </div>
        ))}
      </section>

      {/* Education */}
      <section style={styles.section}>
        <h2>Education</h2>
        {resumeData.education.map((edu, index) => (
          <div key={index} style={styles.education}>
            <h3>{edu.degree}</h3>
            <small>{edu.institution} | {edu.duration}</small>
          </div>
        ))}
      </section>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    lineHeight: 1.6,
    color: "#333"
  },
  header: {
    borderBottom: "2px solid #666",
    paddingBottom: "10px",
    marginBottom: "20px",
    textAlign: "center"
  },
  section: {
    marginBottom: "25px"
  },
  skillsList: {
    listStyleType: "none",
    padding: 0,
    display: "flex",
    flexWrap: "wrap"
  },
  skillItem: {
    backgroundColor: "#007acc",
    color: "#fff",
    borderRadius: "4px",
    padding: "5px 12px",
    margin: "4px 8px 4px 0",
    fontSize: "0.9rem"
  },
  job: {
    marginBottom: "15px"
  },
  education: {
    marginBottom: "10px"
  }
};
export default App;