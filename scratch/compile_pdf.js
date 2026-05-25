import { execSync } from 'child_process';

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const resumes = [
  {
    name: 'Cisco Resume',
    input: 'C:\\Users\\VINAY\\OneDrive\\Desktop\\certifications\\Vinay_Kumar_Cisco_Resume.html',
    output: 'C:\\Users\\VINAY\\OneDrive\\Desktop\\certifications\\Vinay_Kumar_Cisco_Resume.pdf'
  },
  {
    name: 'Software Developer (SDE) Resume',
    input: 'C:\\Users\\VINAY\\OneDrive\\Desktop\\certifications\\Vinay_Kumar_SDE_Resume.html',
    output: 'C:\\Users\\VINAY\\OneDrive\\Desktop\\certifications\\Vinay_Kumar_SDE_Resume.pdf'
  },
  {
    name: 'ServiceNow Developer Resume',
    input: 'C:\\Users\\VINAY\\OneDrive\\Desktop\\certifications\\Vinay_Kumar_ServiceNow_Resume.html',
    output: 'C:\\Users\\VINAY\\OneDrive\\Desktop\\certifications\\Vinay_Kumar_ServiceNow_Resume.pdf'
  },
  {
    name: 'Technical Support Engineer Resume',
    input: 'C:\\Users\\VINAY\\OneDrive\\Desktop\\certifications\\Vinay_Kumar_TechSupport_Resume.html',
    output: 'C:\\Users\\VINAY\\OneDrive\\Desktop\\certifications\\Vinay_Kumar_TechSupport_Resume.pdf'
  },
  {
    name: 'Java Developer Resume',
    input: 'C:\\Users\\VINAY\\OneDrive\\Desktop\\certifications\\Vinay_Kumar_Java_Resume.html',
    output: 'C:\\Users\\VINAY\\OneDrive\\Desktop\\certifications\\Vinay_Kumar_Java_Resume.pdf'
  },
  {
    name: 'Python Developer Resume',
    input: 'C:\\Users\\VINAY\\OneDrive\\Desktop\\certifications\\Vinay_Kumar_Python_Resume.html',
    output: 'C:\\Users\\VINAY\\OneDrive\\Desktop\\certifications\\Vinay_Kumar_Python_Resume.pdf'
  }
];

resumes.forEach((resume) => {
  try {
    console.log(`Compiling ${resume.name}...`);
    execSync(`"${edgePath}" --headless --disable-gpu --print-to-pdf="${resume.output}" "file:///${resume.input.replace(/\\/g, '/')}"`, { stdio: 'inherit' });
    console.log(`${resume.name} compiled successfully!`);
  } catch (e) {
    console.error(`Error compiling ${resume.name}:`, e);
  }
});
