
// 1. VARIABLE DECLARATIONS
let studentName = "Pooja";
let studentAge = 20;
let studentGrade = "A";
let city = "New York";
let address = null;
let phoneNumber = "123-456-7890";
const attendancePercentage = 85;
const courseName = "Introduction to Programming";
const emailAddr = "pooja@gmail.com";
var isEnrolled = true;


// 2. JAVASCRIPT DATA TYPES
console.log("String:", typeof studentName);
console.log("Number:", typeof studentAge);
console.log("Boolean:", typeof isEnrolled);

let studentSection;
console.log("Undefined:", typeof studentSection);
console.log("Null:", typeof address);

const studentInfo = {
    name: studentName,
    age: studentAge,
    grade: studentGrade,
    city: city
};

console.log("Object:", typeof studentInfo);

let subjects = ["C++", "Java", "JavaScript", "HTML", "CSS"];

console.log("Array using typeof:", typeof subjects);
console.log("Is Array:", Array.isArray(subjects));


// 3. STRING OPERATIONS
console.log("Name Length:", studentName.length);
console.log("Uppercase:", studentName.toUpperCase());
console.log("Lowercase:", studentName.toLowerCase());
console.log("First Letter:", studentName.charAt(0));
console.log("Email Contains @:", emailAddr.includes("@"));


// 4. ARRAY OPERATIONS

// forEach()
subjects.forEach((subject, index) => {
    console.log(index + ":", subject);
});

// reduce()
let totalSubjectLength = subjects.reduce(
    (accumulator, currentValue) =>
        accumulator + currentValue.length,
    0
);

console.log("Total Subject Characters:", totalSubjectLength);

// map()
let marksArray = [80, 85, 90, 75, 80];

let mapMarks = marksArray.map(mark => mark + 5);

console.log("Bonus Marks:", mapMarks);

// filter()
let filteredMarks = marksArray.filter(mark => mark >= 80);

console.log("Marks Above or Equal to 80:", filteredMarks);


// 5. ARITHMETIC OPERATIONS
let maxMarks = 100;

let totalMarks = marksArray.reduce(
    (accumulator, currentValue) =>
        accumulator + currentValue,
    0
);

let averageMarks = totalMarks / marksArray.length;

let percentage =
    (totalMarks / (marksArray.length * maxMarks)) * 100;

console.log("Total Marks:", totalMarks);
console.log("Average Marks:", averageMarks);
console.log("Percentage:", percentage + "%");


// 6. CONDITIONAL STATEMENTS

// Pass or Fail
let result;

if (percentage >= 40) {
    result = "Pass";
} else {
    result = "Fail";
}

console.log("Result:", result);


// Examination Eligibility
let eligibility;

if (
    isEnrolled &&
    attendancePercentage >= 75 &&
    percentage >= 40
) {
    eligibility = "Eligible for Examination";
} else {
    eligibility = "Not Eligible for Examination";
}

console.log("Eligibility:", eligibility);


// 7. TYPE CONVERSION

// String to Number
let mark = "85";

console.log("Before Conversion:", typeof mark);

let convertedMark = Number(mark);

console.log("After Conversion:", typeof convertedMark);

// Number to String
let convertedString = String(studentAge);

console.log("Converted String:", convertedString);
console.log("Type:", typeof convertedString);

// Addition after conversion
let a = "50";
let b = 30;

let sum = Number(a) + b;

console.log("Sum:", sum);

// Additional conversion example
let price = "500";

console.log("Before:", typeof price);

let convertedPrice = Number(price);

console.log("After:", typeof convertedPrice);


// 8. STUDENT RECORDS ARRAY
let studentRecords = [];

let defaultStudent = {
    ...studentInfo,
    email: emailAddr,
    phone: phoneNumber,
    course: courseName,
    attendance: attendancePercentage,
    isEnrolled: isEnrolled,
    address: address,
    subjects: subjects,
    marks: marksArray,
    totalMarks: totalMarks,
    averageMarks: averageMarks,
    percentage: percentage,
    result: result,
    eligibility: eligibility
};

studentRecords.push(defaultStudent);

console.log("Default Student Record:", studentRecords);


// 9. DOM ELEMENT SELECTION

const studentForm = document.getElementById("studentForm");

const subjectContainer =
    document.getElementById("subjectContainer");

const addSubjectButton =
    document.getElementById("addSubject");

const removeSubjectButton =
    document.getElementById("removeSubject");

const reportContainer =
    document.getElementById("reportContainer");

const recordsContainer =
    document.getElementById("recordsContainer");

const reportSection =
    document.getElementById("reportSection");

const recordsSection =
    document.querySelector(".records-section");

// Attendance and Enrollment Elements
const attendanceInput =
    document.getElementById("attendance");

const enrollmentBox =
    document.getElementById("enrollmentBox");

const enrollmentStatus =
    document.getElementById("enrollmentStatus");


// 10. SHOW ENROLLMENT STATUS BASED ON ATTENDANCE

attendanceInput.addEventListener("input", function () {

    const attendance = Number(attendanceInput.value);

    if (
        attendanceInput.value !== "" &&
        attendance >= 75 &&
        attendance <= 100
    ) {
        enrollmentBox.style.display = "block";
    } else {
        enrollmentBox.style.display = "none";
        enrollmentStatus.value = "";
    }
});


// 11. ADD SUBJECT BUTTON

addSubjectButton.addEventListener("click", function () {

    const newRow = document.createElement("div");
    newRow.classList.add("subject-row");

    const subjectInput = document.createElement("input");

    subjectInput.type = "text";
    subjectInput.className = "subject";
    subjectInput.placeholder = "Enter Subject Name";
    subjectInput.required = true;

    const marksInput = document.createElement("input");

    marksInput.type = "number";
    marksInput.className = "marks";
    marksInput.placeholder = "Marks (0-100)";
    marksInput.min = "0";
    marksInput.max = "100";
    marksInput.required = true;

    newRow.append(subjectInput, marksInput);

    subjectContainer.appendChild(newRow);
});


// 12. REMOVE SUBJECT BUTTON

removeSubjectButton.addEventListener("click", function () {

    const subjectRows =
        document.querySelectorAll(".subject-row");

    if (subjectRows.length > 1) {
        subjectRows[subjectRows.length - 1].remove();
    } else {
        alert("At least one subject is required!");
    }
});


// 13. FORM SUBMIT EVENT

studentForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // GET STUDENT INFORMATION

    const name =
        document.getElementById("studentName").value.trim();

    const age =
        Number(document.getElementById("studentAge").value);

    const grade =
        document.getElementById("studentGrade").value.trim();

    const course =
        document.getElementById("courseName").value.trim();

    const email =
        document.getElementById("emailAddr").value.trim();

    const phone =
        document.getElementById("phoneNumber").value.trim();

    const studentCity =
        document.getElementById("city").value.trim();

    const studentAddress =
        document.getElementById("address").value.trim();


    // GET ATTENDANCE AND ENROLLMENT

    const attendance = Number(attendanceInput.value);

    const enrolled = enrollmentStatus.value === "true";


    // 14. INPUT VALIDATION

    // Attendance Validation
    if (
        attendanceInput.value === "" ||
        !Number.isFinite(attendance) ||
        attendance < 0 ||
        attendance > 100
    ) {
        alert("Please enter valid attendance between 0 and 100!");
        return;
    }

    // Age Validation
    if (!Number.isInteger(age) || age < 1 || age > 100) {
        alert("Please enter a valid age!");
        return;
    }

    // Enrollment Validation
    if (attendance >= 75 && enrollmentStatus.value === "") {
        alert("Please select Enrollment Status!");
        return;
    }


    // 15. GET SUBJECTS AND MARKS

    const subjectRows =
        document.querySelectorAll(".subject-row");

    const currentSubjects = [];
    const currentMarks = [];

    let valid = true;

    subjectRows.forEach(row => {

        const subject =
            row.querySelector(".subject").value.trim();

        const markValue =
            row.querySelector(".marks").value;

        const mark = Number(markValue);

        if (
            !subject ||
            markValue === "" ||
            !Number.isFinite(mark) ||
            mark < 0 ||
            mark > 100
        ) {
            valid = false;
            return;
        }

        currentSubjects.push(subject);
        currentMarks.push(mark);
    });

    if (!valid || currentMarks.length === 0) {
        alert(
            "Please enter valid subject names and marks between 0 and 100!"
        );
        return;
    }


    // 16. MARKS CALCULATION

    const currentTotal = currentMarks.reduce(
        (accumulator, currentValue) =>
            accumulator + currentValue,
        0
    );

    const currentAverage =
        currentTotal / currentMarks.length;

    const currentMaxMarks =
        currentMarks.length * 100;

    const currentPercentage =
        (currentTotal / currentMaxMarks) * 100;


    // 17. PASS OR FAIL

    let currentResult;

    if (currentPercentage >= 40) {
        currentResult = "Pass";
    } else {
        currentResult = "Fail";
    }


    // 18. EXAMINATION ELIGIBILITY

    let currentEligibility;

    if (
        enrolled &&
        attendance >= 75 &&
        currentPercentage >= 40
    ) {
        currentEligibility = "Eligible for Examination";
    } else {
        currentEligibility = "Not Eligible for Examination";
    }


    // 19. CREATE STUDENT OBJECT

    const newStudent = {
        name: name,
        age: age,
        grade: grade,
        course: course,
        email: email,
        phone: phone,
        city: studentCity,
        address: studentAddress,
        attendance: attendance,
        isEnrolled: enrolled,
        subjects: currentSubjects,
        marks: currentMarks,
        totalMarks: currentTotal,
        averageMarks: currentAverage,
        percentage: currentPercentage,
        result: currentResult,
        eligibility: currentEligibility
    };


    // STORE STUDENT RECORD

    studentRecords.push(newStudent);

    console.log("New Student Record:", newStudent);
    console.log("All Student Records:", studentRecords);


    // 20. GENERATE FINAL STUDENT REPORT

    generateReport(newStudent);


    // RESET FORM

    studentForm.reset();

    // Hide Enrollment Status after form reset
    enrollmentBox.style.display = "none";
    enrollmentStatus.value = "";

    alert("Student Report Generated Successfully!");
});


// 21. GENERATE REPORT FUNCTION

function generateReport(student) {

    // CREATE REPORT CARD

    const reportCard = document.createElement("div");

    reportCard.classList.add("report-card");


    // REPORT HEADING

    const heading = document.createElement("h3");

    heading.textContent = "Student: " + student.name;

    reportCard.appendChild(heading);


    // STUDENT INFORMATION

    const details = document.createElement("div");

    details.classList.add("report-details");

    const studentDetails = [
        ["Name", student.name],
        ["Age", student.age],
        ["Grade", student.grade],
        ["Email", student.email],
        ["Phone", student.phone],
        ["City", student.city],
        ["Address", student.address || "Not Provided"],
        ["Course", student.course],
        [
            "Enrollment Status",
            student.isEnrolled ? "Enrolled" : "Not Enrolled"
        ],
        ["Attendance Percentage", student.attendance + "%"]
    ];

    studentDetails.forEach(([label, value]) => {

        const paragraph = document.createElement("p");

        paragraph.textContent = label + ": " + value;

        details.appendChild(paragraph);
    });

    reportCard.appendChild(details);


    // SUBJECT-WISE MARKS HEADING

    const subjectHeading = document.createElement("h4");

    subjectHeading.textContent = "Subject-wise Marks";

    reportCard.appendChild(subjectHeading);


    // CREATE TABLE

    const table = document.createElement("table");

    const tableHead = document.createElement("thead");

    const headerRow = document.createElement("tr");

    ["Subject", "Marks", "Maximum Marks"].forEach(columnName => {

        const th = document.createElement("th");

        th.textContent = columnName;

        headerRow.appendChild(th);
    });

    tableHead.appendChild(headerRow);

    table.appendChild(tableHead);


    // TABLE BODY

    const tableBody = document.createElement("tbody");

    student.subjects.forEach((subject, index) => {

        const row = document.createElement("tr");

        const subjectCell = document.createElement("td");

        subjectCell.textContent = subject;

        const marksCell = document.createElement("td");

        marksCell.textContent = student.marks[index];

        const maxCell = document.createElement("td");

        maxCell.textContent = "100";

        row.append(subjectCell, marksCell, maxCell);

        tableBody.appendChild(row);
    });

    table.appendChild(tableBody);

    reportCard.appendChild(table);


    // FINAL RESULT SUMMARY

    const summaryHeading = document.createElement("h4");

    summaryHeading.textContent = "Final Result Summary";

    reportCard.appendChild(summaryHeading);

    const summary = document.createElement("div");

    summary.classList.add("summary");

    const summaryDetails = [
        [
            "Total Marks",
            student.totalMarks + " / " +
            (student.marks.length * 100)
        ],
        ["Average Marks", student.averageMarks.toFixed(2)],
        [
            "Overall Percentage",
            student.percentage.toFixed(2) + "%"
        ],
        ["Pass / Fail", student.result],
        ["Examination Eligibility", student.eligibility]
    ];

    summaryDetails.forEach(([label, value]) => {

        const paragraph = document.createElement("p");

        paragraph.textContent = label + ": " + value;

        if (label === "Pass / Fail") {
            paragraph.classList.add(
                student.result === "Pass" ? "pass" : "fail"
            );
        }

        if (label === "Examination Eligibility") {
            paragraph.classList.add(
                student.eligibility === "Eligible for Examination"
                    ? "eligible"
                    : "not-eligible"
            );
        }

        summary.appendChild(paragraph);
    });

    reportCard.appendChild(summary);


    // DISPLAY REPORT AND RECORDS SECTIONS

    reportSection.style.display = "block";

    recordsSection.style.display = "block";


    // DISPLAY REPORT ON WEBPAGE

    reportContainer.prepend(reportCard);


    // DISPLAY ALL STUDENT RECORDS

    displayRecords();
}


// 22. DISPLAY ALL STUDENT RECORDS FUNCTION

function displayRecords() {

    recordsContainer.replaceChildren();

    studentRecords.forEach((student, index) => {

        const recordCard = document.createElement("div");

        recordCard.classList.add("record-card");

        const heading = document.createElement("h3");

        heading.textContent =
            "Student " + (index + 1) + ": " + student.name;

        const info = document.createElement("p");

        info.textContent =
            "Course: " + student.course +
            " | Attendance: " + student.attendance + "%" +
            " | Percentage: " + student.percentage.toFixed(2) + "%" +
            " | Result: " + student.result;

        recordCard.append(heading, info);

        recordsContainer.appendChild(recordCard);
    });
}


// 23. INITIAL CONSOLE INFORMATION

console.log("\n===== STUDENT INFORMATION =====");

console.log("Name:", studentInfo.name);
console.log("Age:", studentInfo.age);
console.log("Email:", emailAddr);
console.log("Phone:", phoneNumber);
console.log("City:", city);
console.log("Course:", courseName);
console.log("Enrollment Status:", isEnrolled);
console.log("Attendance:", attendancePercentage + "%");

console.log("\n===== DEFAULT STUDENT FINAL REPORT =====");

subjects.forEach((subject, index) => {
    console.log(subject + ":", marksArray[index]);
});

console.log("Total Marks:", totalMarks);
console.log("Average Marks:", averageMarks);
console.log("Percentage:", percentage + "%");
console.log("Result:", result);
console.log("Eligibility:", eligibility);


// SHOW DEFAULT STUDENT IN ALL STUDENT RECORDS

displayRecords();
