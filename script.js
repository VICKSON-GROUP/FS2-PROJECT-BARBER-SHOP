// 1. Select the HTML elements
const hamburgerBtn = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const links = document.querySelectorAll('#nav-links a');

// 2. Listen for a click on the hamburger button
hamburgerBtn.addEventListener('click', () => {
    // 3. Toggle the 'active' class to show/hide the menu
    navLinks.classList.toggle('active');

    // Update accessibility attribute and icon
    const isExpanded = navLinks.classList.contains('active');
    hamburgerBtn.setAttribute('aria-expanded', isExpanded);
    hamburgerBtn.textContent = isExpanded ? '✕' : '☰';
});

// 4. Close the menu automatically when any navigation link is clicked
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        hamburgerBtn.textContent = '☰';
    });
});