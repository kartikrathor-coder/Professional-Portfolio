console.log("Script loaded successfully.");


/*Navbar Functionality*/
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger-menu');
//Adding click event//
hamburger.addEventListener('click', () => {
    navbar.classList.toggle('active');
    console.log("Hamburger clicked");
});


/*Theme toggle functionality*/
document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.querySelector('.dark-mode');
    const icon = toggleBtn.querySelector('i');

    // ✅ If no button is found, stop (safety check)
    if (!toggleBtn || !icon) return;

    // ✅ Check saved theme and apply
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    // ✅ Add click event
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');

        // Change icon & save preference
        if (isDark) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }

        console.log("Theme toggled:", isDark ? 'dark' : 'light');
    });
});


// Contact Form Validation and Submission//
/*Contact Form Submission*/
const contactForm = document.getElementById("contact-form");
let formMessage = document.getElementById("form-msg");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault(); // prevent page reload
        console.log("Form Submitted");

        // Getting Values from User //
        let userName = document.getElementById("user-name").value.trim();
        let userEmail = document.getElementById("user-email").value.trim();
        let phone = document.getElementById("user-number").value.trim();
        let message = document.getElementById("user-message").value.trim();

        let msgDiv = document.getElementById("form-msg");

        console.log("Name:", userName);
        console.log("Email:", userEmail);
        console.log("Phone:", phone);
        console.log("Message:", message);

        // Validation //
        if (userName === "" || userEmail === "" || phone === "" || message === "") {
            msgDiv.style.color = "red";
            msgDiv.textContent = "Please fill all the Details."
        } else {
            msgDiv.style.color = "green";
            msgDiv.textContent = "Message sent successfully.";
            console.log("Form Submitted");
        }

        // Name Validation //
        if (userName.length < 3) {
            formMessage.innerHTML = "⚠️ Name must be at least 3 characters long.";
            formMessage.style.color = "red";
            return;
        }

        // Email Validation //
       let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        console.log("Email:", userEmail);
        if (!userEmail.match(emailPattern)) {
            formMessage.innerHTML = "⚠️ Enter a valid email address.";
            formMessage.style.color = "red";
            return;
        }

        // Phone Number Validation //
        if (!/^\d{10}$/.test(phone)) {
            formMessage.innerHTML = "⚠️ Enter a valid 10-digit number.";
            formMessage.style.color = "red";
            return;
        }

        // Saving Values in LocalStorage //
        let contactData = {
            name: userName,
            email: userEmail,
            number: phone,
            message: message,
            date: new Date().toLocaleString()
        };

        console.log(contactData);

        let savedContacts = JSON.parse(localStorage.getItem("contacts")) || [];
        savedContacts.push(contactData);
        localStorage.setItem("contacts", JSON.stringify(savedContacts));

        // Success Message //
        formMessage.innerHTML = "✅ Thank you! Your message has been saved.";
        formMessage.style.color = "green";

        // Reset Form //
        contactForm.reset();
    });
}
