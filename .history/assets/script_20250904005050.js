// Toggle sidebar functionality
const toggleBtn = document.getElementById("toggleBtn");
const sidebar = document.getElementById("sidebar");
const mainContent = document.getElementById("mainContent");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  mainContent.classList.toggle("expanded");

  // Setelah toggle sidebar, pastikan header tabel tetap rata tengah
  const employeeTable = document.getElementById('employeeTable');
  if (employeeTable) {
    const thElements = employeeTable.querySelectorAll('thead th');
    thElements.forEach(th => {
      th.style.textAlign = 'center';
    });
  }
});

// Set active menu item
function setActive(element) {
  // Remove active class from all buttons
  const allButtons = document.querySelectorAll(".sidebar button");
  allButtons.forEach((btn) => btn.classList.remove("active"));

  // Add active class to clicked button
  element.classList.add("active");
}

// Responsive sidebar for mobile
function handleResize() {
  if (window.innerWidth <= 768) {
    sidebar.classList.remove("collapsed");
    mainContent.classList.remove("expanded");
  }
}

window.addEventListener("resize", handleResize);

// Close sidebar on mobile when clicking outside
document.addEventListener("click", (e) => {
  if (window.innerWidth <= 768) {
    if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
      sidebar.classList.remove("show");
    }
  }
});

// Show sidebar on mobile when toggle is clicked
if (window.innerWidth <= 768) {
  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    sidebar.classList.toggle("show");
  });
}
