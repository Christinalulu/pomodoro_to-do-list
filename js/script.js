// Set active navigation based on current page
function setActiveNav() {
  const navItems = document.querySelectorAll('.nav-list li');
  const currentPage = window.location.pathname;

  // Remove active class from all items
  navItems.forEach(item => item.classList.remove('active'));

  // Determine which nav item should be active
  if (currentPage.includes('pomodoro.html')) {
    navItems[2].classList.add('active'); // Pomodoro link
  } else if (currentPage.includes('createTask.html')) {
    // Don't set active for create task (only for todo and pomodoro)
  } else {
    navItems[0].classList.add('active'); // Todo list (default/home)
  }
}

// Run when DOM is loaded
document.addEventListener('DOMContentLoaded', setActiveNav);

// Also run on page load
window.addEventListener('load', setActiveNav);
