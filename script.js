// Sample list of 10 student records stored directly in JavaScript
var students = [
    {
        id: "S101",
        name: "Ali Khan",
        fatherName: "Tariq Khan",
        department: "Computer Science",
        semester: "3rd",
        marks: 88,
        grade: "A"
    },
    {
        id: "S102",
        name: "Sara Ahmed",
        fatherName: "Rashid Ahmed",
        department: "Software Engineering",
        semester: "2nd",
        marks: 92,
        grade: "A+"
    },
    {
        id: "S103",
        name: "Bilal Hassan",
        fatherName: "Kamran Hassan",
        department: "Information Technology",
        semester: "5th",
        marks: 76,
        grade: "B"
    },
    {
        id: "S104",
        name: "Ayesha Malik",
        fatherName: "Imran Malik",
        department: "Computer Science",
        semester: "4th",
        marks: 84,
        grade: "A"
    },
    {
        id: "S105",
        name: "Usman Ali",
        fatherName: "Zafar Ali",
        department: "Data Science",
        semester: "1st",
        marks: 69,
        grade: "C"
    },
    {
        id: "S106",
        name: "Fatima Noor",
        fatherName: "Noor Muhammad",
        department: "Software Engineering",
        semester: "6th",
        marks: 95,
        grade: "A+"
    },
    {
        id: "S107",
        name: "Hamza Raza",
        fatherName: "Salman Raza",
        department: "Cyber Security",
        semester: "3rd",
        marks: 79,
        grade: "B+"
    },
    {
        id: "S108",
        name: "Zainab Iqbal",
        fatherName: "Javed Iqbal",
        department: "Computer Science",
        semester: "7th",
        marks: 81,
        grade: "A-"
    },
    {
        id: "S109",
        name: "Omar Farooq",
        fatherName: "Farooq Azam",
        department: "Information Technology",
        semester: "2nd",
        marks: 64,
        grade: "C"
    },
    {
        id: "S110",
        name: "Hina Siddiqui",
        fatherName: "Asif Siddiqui",
        department: "Data Science",
        semester: "4th",
        marks: 90,
        grade: "A+"
    }
];

// Get references to HTML elements
var searchInput = document.getElementById("searchInput");
var searchBtn = document.getElementById("searchBtn");
var resetBtn = document.getElementById("resetBtn");
var tableBody = document.getElementById("studentTableBody");

// Function to display a list of student records in the HTML table
function displayStudents(studentList) {
    // Clear any existing rows inside the table body
    tableBody.innerHTML = "";

    // If no records match, show the "No student found" message
    if (studentList.length === 0) {
        var emptyRow = document.createElement("tr");
        var emptyCell = document.createElement("td");
        emptyCell.colSpan = 7;
        emptyCell.className = "no-result";
        emptyCell.textContent = "No student found";
        emptyRow.appendChild(emptyCell);
        tableBody.appendChild(emptyRow);
        return;
    }

    // Loop through each student and create a table row
    for (var i = 0; i < studentList.length; i++) {
        var student = studentList[i];
        var row = document.createElement("tr");

        // Create and fill each cell in the row
        var values = [
            student.id,
            student.name,
            student.fatherName,
            student.department,
            student.semester,
            student.marks,
            student.grade
        ];

        for (var j = 0; j < values.length; j++) {
            var cell = document.createElement("td");
            cell.textContent = values[j];
            row.appendChild(cell);
        }

        // Add the completed row to the table body
        tableBody.appendChild(row);
    }
}

// Function to search students by Name or Student ID
function searchStudents() {
    // Get the search text, remove extra spaces, and convert to lowercase
    var query = searchInput.value.trim().toLowerCase();

    // If the search box is empty, show all students
    if (query === "") {
        displayStudents(students);
        return;
    }

    // Array to hold matching student records
    var matchingStudents = [];

    // Check each student's name and ID against the search query
    for (var i = 0; i < students.length; i++) {
        var studentName = students[i].name.toLowerCase();
        var studentId = students[i].id.toLowerCase();

        if (studentName.includes(query) || studentId.includes(query)) {
            matchingStudents.push(students[i]);
        }
    }

    // Display the matching records (or "No student found" if empty)
    displayStudents(matchingStudents);
}

// Function to clear the search box and show all students again
function resetSearch() {
    searchInput.value = "";
    displayStudents(students);
}

// Run search when the Search button is clicked
searchBtn.addEventListener("click", searchStudents);

// Clear search and show all students when the Clear / Reset button is clicked
resetBtn.addEventListener("click", resetSearch);

// Allow pressing the Enter key inside the search box to search
searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchStudents();
    }
});

// Show all student records when the page first loads
displayStudents(students);
