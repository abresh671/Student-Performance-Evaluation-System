// ─── A. Student Information ───────────────────────────────────────────────────
const fullName = "   aBeBe kEbEdE   ";
const age = 22;
const course = "JavaScript";
const score = 85;
const attendance = 90;

// ─── B. Display Student Information ───────────────────────────────────────────
function displayStudentInfo(name, studentAge, studentCourse, studentScore, studentAttendance) {
  return `
Student Information
-------------------
Name: ${name}
Age: ${studentAge}
Course: ${studentCourse}
Score: ${studentScore}
Attendance: ${studentAttendance}%`;
}

// ─── C. Grade Calculator ──────────────────────────────────────────────────────
const calculateGrade = (studentScore) => {
  if (studentScore >= 90) return "A";
  else if (studentScore >= 80) return "B";
  else if (studentScore >= 70) return "C";
  else if (studentScore >= 60) return "D";
  else return "F";
};

// ─── D. Performance Status ────────────────────────────────────────────────────
const getStudentStatus = (studentScore) => {
  if (studentScore >= 90) return "Excellent Performance";
  else if (studentScore >= 60) return "Passed";
  else return "Failed";
};

// ─── E. Exam Eligibility ──────────────────────────────────────────────────────
const checkEligibility = (studentScore, studentAttendance) => {
  return studentScore >= 50 && studentAttendance >= 75 ? "Eligible" : "Not Eligible";
};

// ─── F. String Processing & Ternary ───────────────────────────────────────────
const cleanedName = fullName.trim().toUpperCase();
const isJavascriptStudent = course.toUpperCase().includes("JAVASCRIPT");
const resultMessage = score >= 60 ? "Pass" : "Fail";

console.log(`Student Name: ${cleanedName}`);
console.log(`JavaScript Student: ${isJavascriptStudent}`);
console.log(`Student Status: ${resultMessage}`);

// ─── G. Scope & Loop ──────────────────────────────────────────────────────────

// Global scope
const academyName = "Nexus Academy";

function demonstrateScope() {
  // Function scope
  const studentMessage = "Student evaluation is in progress.";
  console.log(`${academyName}: ${studentMessage}`);

  // Loop — each iteration creates a block scope for stepMessage
  for (let i = 1; i <= 3; i++) {
    // Block scope
    const stepMessage = `Processing evaluation step ${i}...`;
    console.log(stepMessage);
  }
}

demonstrateScope();

// ─── H. Final Performance Report ──────────────────────────────────────────────
const grade = calculateGrade(score);
const status = getStudentStatus(score);
const eligibility = checkEligibility(score, attendance);

const finalReport = `
╔══════════════════════════════════════╗
       STUDENT PERFORMANCE REPORT
╚══════════════════════════════════════╝
${displayStudentInfo(cleanedName, age, course, score, attendance)}

Grade:       ${grade}
Status:      ${status}
Eligibility: ${eligibility}
Academy:     ${academyName}
`;

console.log(finalReport);
