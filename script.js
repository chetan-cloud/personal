const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxCaption = document.querySelector('.lightbox-caption');

document.querySelector('#year').textContent = new Date().getFullYear();

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.querySelector('span').textContent = isOpen ? 'Close' : 'Menu';
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.querySelector('span').textContent = 'Menu';
  });
});

document.querySelectorAll('.photo').forEach((photo) => {
  const openPhoto = () => {
    const image = photo.querySelector('.placeholder');
    lightboxImage.style.backgroundImage = getComputedStyle(image).backgroundImage;
    lightboxImage.style.aspectRatio = getComputedStyle(image).aspectRatio;
    lightboxCaption.textContent = photo.querySelector('figcaption').textContent.trim();
    lightbox.showModal();
  };

  photo.addEventListener('click', openPhoto);
  photo.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openPhoto();
    }
  });
});

document.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
