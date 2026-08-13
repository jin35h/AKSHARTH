/* website/js/gallery.js */
document.addEventListener('DOMContentLoaded', () => {
  // Gallery Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle active class on buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // Lightbox Modal
  const modal = document.getElementById('gallery-lightbox');
  if (!modal) return;

  const modalImg = modal.querySelector('.lightbox-img');
  const modalTitle = modal.querySelector('.lightbox-title');
  const modalCat = modal.querySelector('.lightbox-category');
  const modalDesc = modal.querySelector('.lightbox-desc');
  const modalMaterial = document.getElementById('lightbox-meta-material');
  const modalSpace = document.getElementById('lightbox-meta-space');
  const modalEnquiryBtn = modal.querySelector('.lightbox-enquiry-btn');
  const closeBtn = modal.querySelector('.lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.getAttribute('data-title');
      const category = item.getAttribute('data-category-label');
      const description = item.getAttribute('data-desc');
      const material = item.getAttribute('data-material');
      const space = item.getAttribute('data-space');

      // Populate lightbox content
      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modalTitle.textContent = title;
      modalCat.textContent = category;
      modalDesc.textContent = description;
      modalMaterial.textContent = material;
      modalSpace.textContent = space;

      // Prefill WhatsApp link for this specific project
      const whatsappBase = 'https://wa.me/918160604543';
      const text = encodeURIComponent(`Hello AKSHARTH, I saw the "${title}" project in your gallery and I'm interested in a similar setup for my space. Material: ${material}. Please guide me.`);
      modalEnquiryBtn.href = `${whatsappBase}?text=${text}`;

      // Open modal
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
});
