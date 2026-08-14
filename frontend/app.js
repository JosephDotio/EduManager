const API_URL = "https://edumanager-api-6l1g.onrender.com";
// =============================
// Navigation
// =============================

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".page-section");

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const targetId = link.getAttribute("href").substring(1);

    // Remove active classes
    navLinks.forEach((item) => {
      item.classList.remove("active");
    });

    sections.forEach((section) => {
      section.classList.remove("active-section");
    });

    // Add active class
    link.classList.add("active");

    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.classList.add("active-section");
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});

// =============================
// Current Date
// =============================

const currentDate = document.getElementById("currentDate");

if (currentDate) {
  const today = new Date();

  currentDate.textContent = today.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// =============================
// Fetch Courses
// =============================

async function loadCourses() {
  try {
    const response = await fetch(`${API_URL}/api/courses`);

    const courses = await response.json();

    document.getElementById("courseCount").textContent = courses.length;

    const courseList = document.getElementById("courseList");

    courseList.innerHTML = courses
      .map((course) => {
        return `
                <div class="course-card">

                    <div class="course-top">
                        <span class="course-code">
                            ${course.code}
                        </span>

                        <span>
                            ${course.credits} Credits
                        </span>
                    </div>

                    <h3>${course.name}</h3>

                    <p>
                        <i class="fa-solid fa-user"></i>
                        ${course.instructor}
                    </p>

                    <div class="progress">

                        <div class="progress-top">
                            <span>Course Progress</span>
                            <span>${course.progress}%</span>
                        </div>

                        <div class="progress-bar">
                            <div
                                class="progress-fill"
                                style="width:${course.progress}%"
                            ></div>
                        </div>

                    </div>

                </div>
            `;
      })
      .join("");
  } catch (error) {
    console.error("Courses error:", error);
  }
}

// =============================
// Fetch Assignments
// =============================

async function loadAssignments() {
  try {
    const response = await fetch(`${API_URL}/api/assignments`);

    const assignments = await response.json();

    const pendingAssignments = assignments.filter(
      (assignment) => assignment.status === "Pending",
    );

    document.getElementById("pendingCount").textContent =
      pendingAssignments.length;

    const assignmentList = document.getElementById("assignmentList");

    assignmentList.innerHTML = assignments
      .map((assignment) => {
        const date = new Date(assignment.dueDate).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });

        return `
                <tr>

                    <td>
                        <strong>${assignment.title}</strong>
                    </td>

                    <td>
                        ${assignment.course}
                    </td>

                    <td>
                        ${date}
                    </td>

                    <td>
                        <span class="status ${assignment.status.toLowerCase()}">
                            ${assignment.status}
                        </span>
                    </td>

                </tr>
            `;
      })
      .join("");
  } catch (error) {
    console.error("Assignments error:", error);
  }
}

// =============================
// Fetch Attendance
// =============================

async function loadAttendance() {
  try {
    const response = await fetch(`${API_URL}/api/attendance`);

    const attendance = await response.json();

    const average =
      attendance.reduce((sum, item) => sum + item.percentage, 0) /
      attendance.length;

    document.getElementById("attendanceAverage").textContent =
      Math.round(average) + "%";

    const attendanceList = document.getElementById("attendanceList");

    attendanceList.innerHTML = attendance
      .map((item) => {
        return `
                <div class="attendance-card">

                    <h3>${item.course}</h3>

                    <div class="attendance-number">
                        ${item.percentage}%
                    </div>

                    <div class="attendance-bar">

                        <div
                            class="attendance-fill"
                            style="width:${item.percentage}%"
                        ></div>

                    </div>

                    <p style="margin-top:10px;font-size:10px;color:#858799">
                        ${item.attendedClasses}
                        / ${item.totalClasses}
                        classes attended
                    </p>

                </div>
            `;
      })
      .join("");
  } catch (error) {
    console.error("Attendance error:", error);
  }
}

// =============================
// Fetch Grades
// =============================

async function loadGrades() {
  try {
    const response = await fetch(`${API_URL}/api/grades`);

    const grades = await response.json();

    const average =
      grades.reduce((sum, item) => sum + item.marks, 0) / grades.length;

    document.getElementById("averageMarks").textContent = Math.round(average);

    const gradeList = document.getElementById("gradeList");

    gradeList.innerHTML = grades
      .map((grade) => {
        return `
                <tr>

                    <td>
                        <strong>${grade.course}</strong>
                    </td>

                    <td>
                        ${grade.marks}
                    </td>

                    <td>
                        <span class="status completed">
                            ${grade.grade}
                        </span>
                    </td>

                </tr>
            `;
      })
      .join("");
  } catch (error) {
    console.error("Grades error:", error);
  }
}

// =============================
// Fetch Announcements
// =============================

async function loadAnnouncements() {
  try {
    const response = await fetch(`${API_URL}/api/announcements`);

    const announcements = await response.json();

    const announcementList = document.getElementById("announcementList");

    const announcementPageList = document.getElementById(
      "announcementPageList",
    );

    const createAnnouncement = (announcement) => {
      const date = new Date(announcement.date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });

      return `
                <div class="announcement-card">

                    <h3>${announcement.title}</h3>

                    <p>
                        ${announcement.description}
                    </p>

                    <span class="announcement-date">
                        ${date}
                    </span>

                </div>
            `;
    };

    // Dashboard
    announcementList.innerHTML = announcements
      .slice(0, 3)
      .map(createAnnouncement)
      .join("");

    // Full announcements page
    announcementPageList.innerHTML = announcements
      .map(createAnnouncement)
      .join("");
  } catch (error) {
    console.error("Announcements error:", error);
  }
}

// =============================
// Load Everything
// =============================

loadCourses();
loadAssignments();
loadAttendance();
loadGrades();
loadAnnouncements();

// =============================
// GitHub External API
// =============================

async function loadGitHubProfile() {
  try {
    const response = await fetch("https://api.github.com/users/JosephDotio");

    const user = await response.json();

    const githubProfile = document.getElementById("githubProfile");

    githubProfile.innerHTML = `
            <div class="github-info">

                <img
                    src="${user.avatar_url}"
                    alt="GitHub Avatar"
                    class="github-avatar"
                >

                <div>

                    <h3>${user.name || user.login}</h3>

                    <p class="github-username">
                        @${user.login}
                    </p>

                    <p class="github-bio">
                        ${user.bio || "GitHub developer"}
                    </p>

                </div>

            </div>

            <div class="github-stats">

                <div>
                    <strong>${user.public_repos}</strong>
                    <span>Repositories</span>
                </div>

                <div>
                    <strong>${user.followers}</strong>
                    <span>Followers</span>
                </div>

                <div>
                    <strong>${user.following}</strong>
                    <span>Following</span>
                </div>

            </div>

            <a
                href="${user.html_url}"
                target="_blank"
                class="github-button"
            >
                <i class="fa-brands fa-github"></i>
                View GitHub Profile
            </a>
        `;
  } catch (error) {
    console.error("GitHub API error:", error);

    document.getElementById("githubProfile").innerHTML = `
            <p class="loading">
                Unable to load GitHub profile.
            </p>
        `;
  }
}

loadGitHubProfile();
