// Toggle the mobile navigation menu when the menu icon is clicked
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
});


// Smoothly scroll to the top when clicked
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if(window.scrollY > 300) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// Scroll to top smoothly
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// Trigger animation when the user scrolls to the (.chooseUs-content) section
window.addEventListener('scroll', () => {
    const section = document.querySelector('.chooseUs-content');
    const sectionTop = section.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if(sectionTop < windowHeight - 100) {
    section.classList.add('visible');
    }
});


// Use IntersectionObserver to trigger fade and rise animation on (.chooseUs-content) when in view
const chooseUsSection = document.querySelector('.chooseUs-content');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      chooseUsSection.classList.add('visible');
    }
  });
}, { threshold: 0.3 });

observer.observe(chooseUsSection);


// Show confirmation alert when the main contact form is submitted 
document.querySelector('.contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thanks for reaching out! We’ll get back to you soon.');
});


// Show pop-up advertisement 3 seconds after page load
function showPopup() {
  document.getElementById("popupAd").style.display = "flex";
}

function closePopup() {
  document.getElementById("popupAd").style.display = "none";
}

setTimeout(showPopup, 3000); 


// Handle display of contact modal from popup ad and allow users to click outside the modal to close it
const modal = document.getElementById('contactModal');
const openBtn = document.getElementById('popUpAd');
const closeBtn = document.getElementById('closeModal');
const submitBtn = document.getElementById("submitBtn");

function openModal() {
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}

modal.addEventListener('click', (e) => {
  if(e.target === modal) {
    closeModal();
  }
});


// Handle submission of contact form inside the modal
const modalForm = document.getElementById("contactAd-form");

modalForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("modal-name").value.trim();
    const email = document.getElementById("modal-email").value.trim();
    const address = document.getElementById("modal-address").value.trim();

    if(name && email && address) {
        alert(`Thank you for choosing us, ${name}!`);
        modalForm.reset();
        closeModal();
    } else {
        alert("Please fill out all fields.");
    }
});