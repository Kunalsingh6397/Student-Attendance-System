// ==========================================
// ATTENDIFY ATTENDANCE MANAGEMENT SYSTEM
// ==========================================


// DEFAULT STUDENTS
const defaultStudents = [
    {
        id: 1,
        name: "Rahul Sharma",
        roll: "CS001",
        department: "Computer Science",
        email: "rahul@example.com",
        attendance: 92,
        status: "present"
    },

    {
        id: 2,
        name: "Priya Patel",
        roll: "IT002",
        department: "Information Technology",
        email: "priya@example.com",
        attendance: 88,
        status: "present"
    },

    {
        id: 3,
        name: "Aman Verma",
        roll: "CS003",
        department: "Computer Science",
        email: "aman@example.com",
        attendance: 76,
        status: "late"
    },

    {
        id: 4,
        name: "Sneha Singh",
        roll: "EC004",
        department: "Electronics",
        email: "sneha@example.com",
        attendance: 95,
        status: "present"
    },

    {
        id: 5,
        name: "Arjun Kumar",
        roll: "ME005",
        department: "Mechanical",
        email: "arjun@example.com",
        attendance: 69,
        status: "absent"
    },

    {
        id: 6,
        name: "Neha Gupta",
        roll: "CS006",
        department: "Computer Science",
        email: "neha@example.com",
        attendance: 91,
        status: "present"
    }
];


// GET DATA FROM LOCAL STORAGE

let students = JSON.parse(
    localStorage.getItem("attendanceStudents")
) || defaultStudents;


// ==========================================
// DATE
// ==========================================

function displayCurrentDate() {

    const date = new Date();

    const options = {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric"
    };

    document.getElementById("currentDate").textContent =
        date.toLocaleDateString("en-IN", options);
}


// ==========================================
// SAVE DATA
// ==========================================

function saveData() {

    localStorage.setItem(
        "attendanceStudents",
        JSON.stringify(students)
    );
}


// ==========================================
// GET INITIALS
// ==========================================

function getInitials(name) {

    return name
        .split(" ")
        .map(word => word.charAt(0))
        .slice(0, 2)
        .join("")
        .toUpperCase();
}


// ==========================================
// RENDER STUDENTS
// ==========================================

function renderStudents() {

    const table = document.getElementById("studentTable");

    const searchValue =
        document.getElementById("searchInput").value
        .toLowerCase();

    const filter =
        document.getElementById("filterStatus").value;


    const filteredStudents = students.filter(student => {

        const matchesSearch =
            student.name.toLowerCase().includes(searchValue) ||
            student.roll.toLowerCase().includes(searchValue) ||
            student.department.toLowerCase().includes(searchValue);

        const matchesFilter =
            filter === "all" ||
            student.status === filter;

        return matchesSearch && matchesFilter;
    });


    table.innerHTML = "";


    if (filteredStudents.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;padding:40px;color:#6b7280;">
                    No students found
                </td>
            </tr>
        `;

    } else {

        filteredStudents.forEach(student => {

            const row = document.createElement("tr");

            row.innerHTML = `

                <td>

                    <div class="student-info">

                        <div class="student-avatar">
                            ${getInitials(student.name)}
                        </div>

                        <div>
                            <strong>${student.name}</strong>
                            <small>${student.email}</small>
                        </div>

                    </div>

                </td>


                <td>
                    ${student.roll}
                </td>


                <td>
                    ${student.department}
                </td>


                <td>

                    <div class="progress-wrapper">

                        <div class="progress">

                            <div
                                class="progress-bar"
                                style="width:${student.attendance}%"
                            ></div>

                        </div>

                        <span class="attendance-value">
                            ${student.attendance}%
                        </span>

                    </div>

                </td>


                <td>

                    <span class="status ${student.status}">

                        <i class="${getStatusIcon(student.status)}"></i>

                        ${capitalize(student.status)}

                    </span>

                </td>


                <td>

                    <div class="action-buttons">

                        <button
                            class="action-btn present-btn"
                            title="Present"
                            onclick="changeStatus(${student.id}, 'present')"
                        >
                            <i class="fa-solid fa-check"></i>
                        </button>


                        <button
                            class="action-btn absent-btn"
                            title="Absent"
                            onclick="changeStatus(${student.id}, 'absent')"
                        >
                            <i class="fa-solid fa-xmark"></i>
                        </button>


                        <button
                            class="action-btn late-btn"
                            title="Late"
                            onclick="changeStatus(${student.id}, 'late')"
                        >
                            <i class="fa-solid fa-clock"></i>
                        </button>


                        <button
                            class="action-btn delete-btn"
                            title="Delete"
                            onclick="deleteStudent(${student.id})"
                        >
                            <i class="fa-solid fa-trash"></i>
                        </button>

                    </div>

                </td>

            `;

            table.appendChild(row);

        });

    }


    document.getElementById("studentCount").textContent =
        `Showing ${filteredStudents.length} of ${students.length} students`;

    updateDashboard();
}


// ==========================================
// STATUS ICON
// ==========================================

function getStatusIcon(status) {

    if (status === "present") {
        return "fa-solid fa-circle-check";
    }

    if (status === "absent") {
        return "fa-solid fa-circle-xmark";
    }

    return "fa-solid fa-clock";
}


// ==========================================
// CAPITALIZE
// ==========================================

function capitalize(value) {

    return value.charAt(0).toUpperCase() +
        value.slice(1);

}


// ==========================================
// CHANGE ATTENDANCE STATUS
// ==========================================

function changeStatus(id, status) {

    const student = students.find(
        student => student.id === id
    );

    if (!student) return;


    student.status = status;


    // Update attendance percentage

    if (status === "present") {

        student.attendance =
            Math.min(100, student.attendance + 1);

    }

    if (status === "absent") {

        student.attendance =
            Math.max(0, student.attendance - 1);

    }


    saveData();

    renderStudents();

    showToast(
        `${student.name} marked ${capitalize(status)}`
    );
}


// ==========================================
// UPDATE DASHBOARD
// ==========================================

function updateDashboard() {

    const total = students.length;

    const present =
        students.filter(s => s.status === "present").length;

    const absent =
        students.filter(s => s.status === "absent").length;

    const late =
        students.filter(s => s.status === "late").length;


    const average =
        total === 0
            ? 0
            : Math.round(
                students.reduce(
                    (sum, student) =>
                        sum + student.attendance,
                    0
                ) / total
            );


    document.getElementById("totalStudents").textContent =
        total;

    document.getElementById("presentStudents").textContent =
        present;

    document.getElementById("absentStudents").textContent =
        absent;

    document.getElementById("averageAttendance").textContent =
        average + "%";


    document.getElementById("presentLegend").textContent =
        present;

    document.getElementById("absentLegend").textContent =
        absent;

    document.getElementById("lateLegend").textContent =
        late;


    const percentage =
        total === 0
            ? 0
            : Math.round((present / total) * 100);


    document.getElementById("attendancePercent").textContent =
        percentage + "%";


    // Update circle

    const degrees =
        percentage * 3.6;

    document.querySelector(".circle-chart").style.background =
        `conic-gradient(
            var(--primary) ${degrees}deg,
            #e5e7eb ${degrees}deg
        )`;
}


// ==========================================
// ADD STUDENT
// ==========================================

document
    .getElementById("studentForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const name =
            document.getElementById("studentName").value.trim();

        const roll =
            document.getElementById("rollNumber").value.trim();

        const department =
            document.getElementById("department").value;

        const email =
            document.getElementById("studentEmail").value.trim();


        if (!name || !roll || !department) {

            showToast("Please fill all required fields");

            return;
        }


        // Check duplicate roll number

        const exists = students.some(
            student =>
                student.roll.toLowerCase() ===
                roll.toLowerCase()
        );


        if (exists) {

            showToast("Roll number already exists");

            return;
        }


        const newStudent = {

            id: Date.now(),

            name: name,

            roll: roll,

            department: department,

            email: email || "No email provided",

            attendance: 0,

            status: "absent"

        };


        students.push(newStudent);

        saveData();

        renderStudents();

        closeModal();

        this.reset();

        showToast("Student added successfully");

    });


// ==========================================
// DELETE STUDENT
// ==========================================

function deleteStudent(id) {

    const student =
        students.find(s => s.id === id);


    if (!student) return;


    const confirmation =
        confirm(
            `Are you sure you want to delete ${student.name}?`
        );


    if (!confirmation) return;


    students =
        students.filter(
            student => student.id !== id
        );


    saveData();

    renderStudents();

    showToast("Student deleted successfully");
}


// ==========================================
// MARK ALL PRESENT
// ==========================================

function markAllPresent() {

    if (students.length === 0) {

        showToast("No students available");

        return;
    }


    students.forEach(student => {

        student.status = "present";

        student.attendance =
            Math.min(100, student.attendance + 1);

    });


    saveData();

    renderStudents();

    showToast("All students marked present");
}


// ==========================================
// MARK ALL ABSENT
// ==========================================

function markAllAbsent() {

    if (students.length === 0) {

        showToast("No students available");

        return;
    }


    students.forEach(student => {

        student.status = "absent";

        student.attendance =
            Math.max(0, student.attendance - 1);

    });


    saveData();

    renderStudents();

    showToast("All students marked absent");
}


// ==========================================
// MODAL
// ==========================================

function openModal() {

    document
        .getElementById("studentModal")
        .classList.add("show");

    document
        .getElementById("studentName")
        .focus();
}


function closeModal() {

    document
        .getElementById("studentModal")
        .classList.remove("show");
}


// Close modal by clicking outside

document
    .getElementById("studentModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeModal();

        }

    });


// ESC key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeModal();

    }

});


// ==========================================
// TOAST MESSAGE
// ==========================================

let toastTimer;


function showToast(message) {

    const toast =
        document.getElementById("toast");

    const toastMessage =
        document.getElementById("toastMessage");


    toastMessage.textContent = message;

    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);
}


// ==========================================
// MOBILE SIDEBAR
// ==========================================

function toggleSidebar() {

    document
        .getElementById("sidebar")
        .classList.toggle("open");

}


// Close sidebar when clicking menu item

document.querySelectorAll(".menu-item").forEach(item => {

    item.addEventListener("click", function() {

        if (window.innerWidth <= 800) {

            document
                .getElementById("sidebar")
                .classList.remove("open");

        }

    });

});


// ==========================================
// INITIALIZE APPLICATION
// ==========================================

displayCurrentDate();

renderStudents();