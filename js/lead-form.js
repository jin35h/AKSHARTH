/* website/js/lead-form.js */
document.addEventListener('DOMContentLoaded', () => {
  // FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-content').style.maxHeight = null;
        otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Lead Form handling with dynamic WhatsApp redirect
  const leadForm = document.getElementById('consultation-form');
  if (!leadForm) return;

  const btnWhatsApp = document.getElementById('btn-form-whatsapp');
  const btnSubmit = document.getElementById('btn-form-submit');

  const buildWhatsAppMessage = () => {
    const name = document.getElementById('form-name').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const city = document.getElementById('form-city').value.trim();
    const space = document.getElementById('form-space').value;
    const product = document.getElementById('form-product').value;
    const size = document.getElementById('form-size').value.trim();
    const message = document.getElementById('form-message').value.trim();

    // Construct highly professional pre-filled query
    let msg = `Hello AKSHARTH,\n\nI would like to request a consultation for an interior solution.\n`;
    if (name) msg += `*Name:* ${name}\n`;
    if (phone) msg += `*Mobile:* ${phone}\n`;
    if (city) msg += `*Location:* ${city}\n`;
    if (space) msg += `*Space Type:* ${space}\n`;
    if (product) msg += `*Product Interest:* ${product}\n`;
    if (size) msg += `*Approx Wall Size:* ${size}\n`;
    if (message) msg += `*Message:* ${message}\n`;
    
    return encodeURIComponent(msg);
  };

  const validateForm = () => {
    const name = document.getElementById('form-name');
    const phone = document.getElementById('form-phone');
    const city = document.getElementById('form-city');

    if (!name.value.trim()) {
      alert('Please enter your full name.');
      name.focus();
      return false;
    }

    if (!phone.value.trim() || !/^\d{10}$/.test(phone.value.trim())) {
      alert('Please enter a valid 10-digit mobile number.');
      phone.focus();
      return false;
    }

    if (!city.value.trim()) {
      alert('Please enter your location/city.');
      city.focus();
      return false;
    }

    return true;
  };

  btnWhatsApp.addEventListener('click', (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const formattedMessage = buildWhatsAppMessage();
    const whatsappURL = `https://wa.me/918160604543?text=${formattedMessage}`;
    
    window.open(whatsappURL, '_blank');
  });

  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Simulate database/API submission success
    btnSubmit.innerHTML = 'Sending...';
    btnSubmit.disabled = true;

    setTimeout(() => {
      alert('Thank you! Your inquiry has been received. Our team will contact you shortly.');
      leadForm.reset();
      btnSubmit.innerHTML = 'Request Free Consultation';
      btnSubmit.disabled = false;
    }, 1200);
  });
});
