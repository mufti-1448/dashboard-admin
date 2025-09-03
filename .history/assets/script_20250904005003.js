// Script untuk toggle sidebar dan memastikan header tabel tetap rata tengah

document.addEventListener('DOMContentLoaded', function () {
  const toggleBtn = document.getElementById('toggleBtn');
  const sidebar = document.getElementById('sidebar');
  const mainContent = document.getElementById('mainContent');
  const employeeTable = document.getElementById('employeeTable');

  toggleBtn.addEventListener('click', function () {
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('expanded');

    // Setelah toggle sidebar, pastikan header tabel tetap rata tengah
    centerTableHeaders();
  });

  function centerTableHeaders() {
    const thElements = employeeTable.querySelectorAll('thead th');
    thElements.forEach(th => {
      th.style.textAlign = 'center';
    });
  }

  // Initial call to center headers on page load
  centerTableHeaders();
});
