// =========================================
// Library Management System - script.js
// Student: Subham Singh
// =========================================

// ---- Set Active Nav Link based on current page ----
function setActiveNav() {
    var links = document.querySelectorAll('nav ul li a');
    var currentPage = window.location.pathname.split('/').pop();

    // default to index if empty
    if (currentPage === '' || currentPage === '/') {
        currentPage = 'index.html';
    }

    links.forEach(function(link) {
        var href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });
}

// ---- Book Issue Modal (books.html) ----
function openIssueModal(bookTitle, bookAuthor) {
    var modal = document.getElementById('issueModal');
    if (!modal) return;

    // Set book info in modal
    document.getElementById('modalBookTitle').textContent = bookTitle;
    document.getElementById('modalBookAuthor').textContent = bookAuthor;

    // Set today's date as issue date
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var yyyy = today.getFullYear();
    document.getElementById('issueDate').value = yyyy + '-' + mm + '-' + dd;

    // Set return date (14 days from today)
    var returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 14);
    var rd = String(returnDate.getDate()).padStart(2, '0');
    var rm = String(returnDate.getMonth() + 1).padStart(2, '0');
    var ry = returnDate.getFullYear();
    document.getElementById('returnDate').value = ry + '-' + rm + '-' + rd;

    modal.classList.add('show');
}

function closeIssueModal() {
    var modal = document.getElementById('issueModal');
    if (modal) {
        modal.classList.remove('show');
        // Clear form fields
        var inputs = modal.querySelectorAll('input');
        inputs.forEach(function(input) {
            if (input.id !== 'issueDate' && input.id !== 'returnDate') {
                input.value = '';
            }
        });
    }
}

// Handle issue form submission
function handleIssueForm(event) {
    event.preventDefault();

    var memberName = document.getElementById('memberName').value.trim();
    var memberId = document.getElementById('memberId').value.trim();

    if (memberName === '' || memberId === '') {
        alert('Please fill in all fields to issue the book.');
        return;
    }

    var bookTitle = document.getElementById('modalBookTitle').textContent;

    // Show success message
    alert('Book "' + bookTitle + '" has been issued successfully to ' + memberName + '!\n\nPlease return it within 14 days.');

    closeIssueModal();
}

// ---- Book Search Filter (books.html) ----
function filterBooks() {
    var searchInput = document.getElementById('bookSearch');
    var genreFilter = document.getElementById('genreFilter');
    if (!searchInput) return;

    var searchTerm = searchInput.value.toLowerCase();
    var selectedGenre = genreFilter ? genreFilter.value.toLowerCase() : '';

    var cards = document.querySelectorAll('.book-card');

    cards.forEach(function(card) {
        var title = card.querySelector('h3').textContent.toLowerCase();
        var author = card.querySelector('.author').textContent.toLowerCase();
        var genre = card.querySelector('.genre-tag') ? card.querySelector('.genre-tag').textContent.toLowerCase() : '';

        var matchesSearch = title.includes(searchTerm) || author.includes(searchTerm);
        var matchesGenre = selectedGenre === '' || genre.includes(selectedGenre);

        if (matchesSearch && matchesGenre) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ---- Contact Form (contact.html) ----
function handleContactForm(event) {
    event.preventDefault();

    var name = document.getElementById('contactName').value.trim();
    var email = document.getElementById('contactEmail').value.trim();
    var subject = document.getElementById('contactSubject').value.trim();
    var message = document.getElementById('contactMessage').value.trim();

    // Basic validation
    if (name === '' || email === '' || message === '') {
        alert('Please fill in all required fields.');
        return;
    }

    // Basic email format check
    if (!email.includes('@') || !email.includes('.')) {
        alert('Please enter a valid email address.');
        return;
    }

    // Show success message
    var successMsg = document.getElementById('successMsg');
    if (successMsg) {
        successMsg.style.display = 'block';
        successMsg.textContent = 'Thank you, ' + name + '! Your message has been sent. We will reply to ' + email + ' soon.';
    }

    // Reset form
    event.target.reset();

    // Hide success message after 5 seconds
    setTimeout(function() {
        if (successMsg) {
            successMsg.style.display = 'none';
        }
    }, 5000);
}

// Close modal if clicked outside
window.addEventListener('click', function(event) {
    var modal = document.getElementById('issueModal');
    if (modal && event.target === modal) {
        closeIssueModal();
    }
});

// Run on page load
document.addEventListener('DOMContentLoaded', function() {
    setActiveNav();

    // Attach search event listeners if on books page
    var bookSearch = document.getElementById('bookSearch');
    if (bookSearch) {
        bookSearch.addEventListener('input', filterBooks);
    }

    var genreFilter = document.getElementById('genreFilter');
    if (genreFilter) {
        genreFilter.addEventListener('change', filterBooks);
    }

    // Attach contact form listener
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Attach issue form listener
    var issueForm = document.getElementById('issueForm');
    if (issueForm) {
        issueForm.addEventListener('submit', handleIssueForm);
    }
});
