const semesterSubjects = {
    1: [
        { name: "BS3171 – Physics and Chemistry Laboratory", credit: 2 },
        { name: "CY3151 – Engineering Chemistry", credit: 3 },  
        { name: "GE3151 – Problem Solving and Python Programming", credit: 3 },
        {name: "GE3152 - Heritage of Tamil", credit: 1 },
        { name: "GE3171 – Problem Solving and Python Programming Laboratory", credit: 2 },
        {name: "GE3172 - Corresponds to English Laboratory",credit:2 },
        { name: "HS3152 - Professional English I", credit: 2 },
        { name: "MA3151 – Matrices and Calculus", credit: 3 },
        { name: "PH3151 – Engineering Physics", credit: 3 },  
    ],
    2: [
         { name: "BE3251 – Basic Electrical and Electronics Engineering", credit: 3 },
         {name:"CS3251 - Programming in C", credit:3},
         { name: "CS3271 – Programming Laboratory II", credit: 2 },
        { name: "GE3251 – Engineering Graphics", credit: 4 },
        {name:"GE3252 - Heritage of Tamil II", credit:1},
         { name: "GE3271 – Engineering Practices Laboratory", credit: 2 },
         {name:"GE3272 - Professional Communication",credit:2},
        { name: "HS3252 – Professional English II", credit: 3 },
        { name: "MA3251 – Statistics and Numerical Methods", credit: 4 },
        { name: "PH3256 – Physics for Information Science", credit: 3 },    
    ],
    3: [
        {name:"CD3281 - Data Structure and Algorithms Laboratory",credit:2},
        {name:"CD3291 - Data Structure and Algorithms",credit:3},
        { name: "CS3351 – Digital Principles and Computer Organization", credit: 3 }, 
        {name:"CS3352-Foundation of Data Science", credit:3},
        {name:"CS3361 - Data Science Laboratory", credit:2 },
        { name: "CS3381 – Object Oriented Programming Laboratory", credit: 2 },
        { name: "CS3391 – Object Oriented Programming ", credit: 3 },
        {name: "GE3361 - Professional Development", credit:2},
        { name: "MA3354 – Discrete Mathematics", credit: 4 }   
    ],
    4: [
        { name: "CS3451 – Introduction to Operating Systems", credit: 3 },
        { name: "CS3452 – Theory of Computation", credit: 4 },
        { name: "CS3461 – Operating Systems Laboratory", credit: 2 },
        { name: "CS3481 – Database Management Systems Laboratory", credit: 2 }, 
        { name: "CS3491 – Artificial Intelligence and Machine Learning", credit: 3 },
        { name: "CS3492 – Database Management Systems", credit: 3 },
        { name: "GE3451 – Environmental Sciences and Sustainability", credit: 2 },
        { name: "IT3401 – Web Essentials", credit: 3 },
        {name:"NM1022 - Naan Muthalvan",credit:2}
    ],
    5: [
        { name: "CCS334 – Big Data Analysis", credit:3},
        { name: "CCS335 – Cloud Compution ", credit: 3 },
         { name: "CCS335 – Cloud Compution Laboratory ", credit: 3 },
         { name: "CS3551 Distributed Computing", credit:3  },
        { name: "CS3591 – Computer Networks", credit:3  },
        { name: "CS3691 - Embedded Systems and IoT", credit:3  },
        { name: "IT3501 – Full Stack Web Development", credit:3  },
        { name: "IT3511 – Full Stack Web Development Laboratory", credit:3  },
        { name: "MX3084 – Dister Risk Reduction And Management ", credit: 3 },
        {name:"SB8026 - "},    
    ],
    6: [
        { name: "CCS356 – Object Oriented Software Engineering", credit: 4 },
        { name: "CCS370 - UI&Ux Design", credit:3  },
        { name: "CCS336 - Cloud Service Management", credit:3  },
        { name: "CCS372 - Virtulation", credit: 3 },
        { name: "IT3681 – Mobile Application Development Laboratory", credit: 1.5 },
        { name: "CCW332  -  Digital Marketing", credit:3 }
     ],
    7: [
        { name: "GE3791 – Human Values and Ethics", credit: 2 },
        { name: "Professional Elective III", credit: 3 },
        { name: "OHS352 - Project Report Writing", credit: 3 },
        { name: "AI3021 - IT in Agriculture System", credit: 3 },
        { name: "GE8077 - Total Quality Management", credit: 2 },
        { name: "Project Work Phase I", credit: 2 }
    ],
    8: [
        { name: "Professional Elective V", credit: 3 },
        { name: "Project Work Phase II", credit: 12 }
    ]
};

const gradePoints = {
    "O": 10,
    "A+": 9,
    "A": 8,
    "B+": 7,
    "B": 6,
    "C": 5,
    "U": 0
};

const gradesContainer = document.getElementById('gradesContainer');
const semesterInput = document.getElementById('semester');
const cgpaForm = document.getElementById('cgpaForm');
const resultDiv = document.getElementById('result');
const refreshBtn = document.getElementById('refreshBtn');

// Populate subjects when semester changes
semesterInput.addEventListener('change', function() {
    const sem = parseInt(this.value, 10);
    gradesContainer.innerHTML = '';
    if (semesterSubjects[sem]) {
        semesterSubjects[sem].forEach((subject, idx) => {
            const div = document.createElement('div');
            div.className = 'grade-input';
            div.innerHTML = `
                <label>Subject ${idx + 1} Name:</label>
                <input type="text" name="subjectName" value="${subject.name}" readonly>
                <label>Grade:</label>
                <select name="grade" required>
                    <option value="">Select</option>
                    <option value="O">O</option>
                    <option value="A+">A+</option>
                    <option value="A">A</option>
                    <option value="B+">B+</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="U">U</option>
                </select>
                <label>Credit:</label>
                <input type="number" name="credit" value="${subject.credit}" readonly>
            `;
            gradesContainer.appendChild(div);
        });
    }
});



cgpaForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const semester = semesterInput.value;
    if (!semester || semester < 1 || semester > 8) {
        resultDiv.textContent = "Please enter a valid semester (1-8).";
        return;
    }
    const gradeInputs = gradesContainer.querySelectorAll('.grade-input');
    let totalWeightedPoints = 0;
    let totalCredits = 0;

    gradeInputs.forEach(inputDiv => {
        const grade = inputDiv.querySelector('select[name="grade"]').value;
        const credit = parseInt(inputDiv.querySelector('input[name="credit"]').value, 10);

        // U grade is considered as 0, but still included in total credits
        if (grade && credit > 0) {
            totalWeightedPoints += gradePoints[grade] * credit;
            totalCredits += credit;
        }
    });

    if (totalCredits === 0) {
        resultDiv.textContent = "Please enter valid grades.";
    } else {
        const cgpa = (totalWeightedPoints / totalCredits).toFixed(2);
        resultDiv.textContent = `Semester ${semester} CGPA: ${cgpa}`;
    }
});

refreshBtn.addEventListener('click', () => {
    window.location.reload();
});
// ...existing code...

cgpaForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const semester = semesterInput.value;
    if (!semester || semester < 1 || semester > 8) {
        resultDiv.textContent = "Please enter a valid semester (1-8).";
        return;
    }
    const gradeInputs = gradesContainer.querySelectorAll('.grade-input');
    let totalWeightedPoints = 0;
    let totalCredits = 0;

    gradeInputs.forEach(inputDiv => {
        const grade = inputDiv.querySelector('select[name="grade"]').value;
        const credit = parseFloat(inputDiv.querySelector('input[name="credit"]').value);

        if (grade && credit > 0) {
            totalWeightedPoints += gradePoints[grade] * credit;
            totalCredits += credit;
        }
    });

    if (totalCredits === 0) {
        resultDiv.textContent = "Please enter valid grades.";
    } else {
        const cgpa = (totalWeightedPoints / totalCredits).toFixed(2);
        resultDiv.textContent = `Semester ${semester} CGPA: ${cgpa}`;
        // Set the corresponding semester CGPA input
        const semCgpaInput = document.getElementById(`sem${semester}cgpa`);
        if (semCgpaInput) semCgpaInput.value = cgpa;
    }
});

// Calculate overall CGPA from all 8 semester CGPA inputs
document.getElementById('calcOverallBtn').addEventListener('click', function() {
    let sum = 0;
    let count = 0;
    for (let i = 1; i <= 8; i++) {
        const val = parseFloat(document.getElementById(`sem${i}cgpa`).value);
        if (!isNaN(val) && val > 0) {
            sum += val;
            count++;
        }
    }
    const overall = count > 0 ? (sum / count).toFixed(2) : '';
    document.getElementById('overallcgpa').value = overall;
});

// ...existing code...
// ...existing code...

document.getElementById('calcOverallBtn').addEventListener('click', function() {
    let sum = 0;
    let count = 0;
    for (let i = 1; i <= 8; i++) {
        const val = parseFloat(document.getElementById(`sem${i}cgpa`).value);
        if (!isNaN(val) && val > 0) {
            sum += val;
            count++;
        }
    }
    const overall = count > 0 ? (sum / count).toFixed(2) : '';
    document.getElementById('overallcgpa').value = overall;

    // Calculate and show percentage
    let percentage = '';
    if (overall) {
        percentage = ((overall) * 9.5).toFixed(2) + ' %';
    }
    document.getElementById('overallPercentage').value = percentage;
});

// ...existing code...
// ...existing code...


// ...existing code...

// ...existing code...

// Email dialog logic
const emailDialog = document.getElementById('emailDialog');
const sendEmailBtn = document.getElementById('sendEmailBtn');
const closeEmailDialog = document.getElementById('closeEmailDialog');
const sendToEmail = document.getElementById('sendToEmail');
const emailAddress = document.getElementById('emailAddress');

sendEmailBtn.addEventListener('click', () => {
    emailDialog.style.display = 'block';
});

closeEmailDialog.addEventListener('click', () => {
    emailDialog.style.display = 'none';
    emailAddress.value = '';
});

window.addEventListener('click', function(event) {
    if (event.target == emailDialog) {
        emailDialog.style.display = "none";
        emailAddress.value = '';
    }
});

sendToEmail.addEventListener('click', () => {
    const email = emailAddress.value.trim();
    const cgpa = document.getElementById('overallcgpa').value;
    const percent = document.getElementById('overallPercentage').value;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }
    if (!cgpa) {
        alert("Please calculate your final CGPA first.");
        return;
    }
    const subject = encodeURIComponent("My Final CGPA Result");
    const body = encodeURIComponent(`My Final CGPA is: ${cgpa}\nEquivalent Percentage: ${percent}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    emailDialog.style.display = 'none';
    emailAddress.value = '';
});
// WhatsApp dialog logic
const whatsappDialog = document.getElementById('whatsappDialog');
const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');
const closeDialog = document.getElementById('closeDialog');
const sendToWhatsapp = document.getElementById('sendToWhatsapp');
const whatsappNumber = document.getElementById('whatsappNumber');

sendWhatsappBtn.addEventListener('click', () => {
    whatsappDialog.style.display = 'block';
});

closeDialog.addEventListener('click', () => {
    whatsappDialog.style.display = 'none';
    whatsappNumber.value = '';
});

window.onclick = function(event) {
    if (event.target == whatsappDialog) {
        whatsappDialog.style.display = "none";
        whatsappNumber.value = '';
    }
};

sendToWhatsapp.addEventListener('click', () => {
    const number = whatsappNumber.value.trim();
    const cgpa = document.getElementById('overallcgpa').value;
    const percent = document.getElementById('overallPercentage').value;
    if (!number || !/^(\+?\d{10,15})$/.test(number)) {
        alert("Please enter a valid mobile number with country code.");
        return;
    }
    if (!cgpa) {
        alert("Please calculate your final CGPA first.");
        return;
    }
    const msg = `My Final CGPA is: ${cgpa}\nEquivalent Percentage: ${percent}`;
    const url = `https://wa.me/${number.replace('+','')}/?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    whatsappDialog.style.display = 'none';
    whatsappNumber.value = '';
});