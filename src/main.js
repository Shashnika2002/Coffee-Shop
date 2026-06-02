// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');

  if (btn && menu) {
    btn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });
  }

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        navbar.classList.add('bg-coffee-dark/95', 'backdrop-blur-md', 'border-b', 'border-white/5');
        navbar.classList.remove('bg-transparent', 'border-transparent');
      } else {
        // If on home page, keep the background transparent at top
        if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname === '') {
          navbar.classList.remove('bg-coffee-dark/95', 'backdrop-blur-md', 'border-b', 'border-white/5');
          navbar.classList.add('bg-transparent', 'border-transparent');
        }
      }
    });

    // Initial check for Home Page
    if ((window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname === '') && window.scrollY <= 10) {
      navbar.classList.remove('bg-coffee-dark/95', 'backdrop-blur-md', 'border-b', 'border-white/5');
      navbar.classList.add('bg-transparent', 'border-transparent');
    }
  }

  // Contact form EmailJS handling
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    // Initialize EmailJS
    emailjs.init({
      publicKey: "2JizMERsiN1xLmzLz"
    });

    contactForm.addEventListener('submit', function(event) {
      event.preventDefault();
      
      const submitBtn = document.getElementById('submit-btn');
      const spinner = document.getElementById('loading-spinner');
      const statusMessage = document.getElementById('status-message');
      const btnText = submitBtn.querySelector('span');

      // UI Loading state
      btnText.textContent = 'Sending...';
      spinner.classList.remove('hidden');
      submitBtn.disabled = true;
      statusMessage.className = 'hidden text-sm font-medium tracking-wide p-4 rounded-sm mt-4';

      const formData = new FormData(contactForm);
      const templateParams = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        time: new Date().toLocaleString()
      };

      emailjs.send('service_8pz3dsx', 'template_bcbljrl', templateParams)
        .then(() => {
            spinner.classList.add('hidden');
            btnText.textContent = 'Send Message';
            submitBtn.disabled = false;
            
            statusMessage.textContent = 'Message sent successfully!';
            statusMessage.classList.add('bg-green-500/10', 'text-green-500', 'border', 'border-green-500/20');
            statusMessage.classList.remove('hidden');
            
            contactForm.reset();

            setTimeout(() => {
              statusMessage.classList.add('hidden');
            }, 5000);
        }, (error) => {
            spinner.classList.add('hidden');
            btnText.textContent = 'Send Message';
            submitBtn.disabled = false;
            
            statusMessage.textContent = 'Oops! Something went wrong. Please try again.';
            statusMessage.classList.add('bg-red-500/10', 'text-red-500', 'border', 'border-red-500/20');
            statusMessage.classList.remove('hidden');
            console.error('FAILED...', error);

            setTimeout(() => {
              statusMessage.classList.add('hidden');
            }, 5000);
        });
    });
  }
});
