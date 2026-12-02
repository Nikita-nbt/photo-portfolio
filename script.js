
const galleryContainer = document.querySelector('.gallery');
const filterButtons = document.querySelectorAll('.gallery-filters button');

const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const closeButton = document.querySelector('.lightbox-close');
const prevButton = document.querySelector('.lightbox-prev');
const nextButton = document.querySelector('.lightbox-next');

galleryContainer.innerHTML = '';

galleryData.forEach((item) => {
    const photo = document.createElement('img');

    photo.src = item.src;
    photo.alt = item.title;
    photo.dataset.category = item.category;

    galleryContainer.appendChild(photo);
});

const photos = document.querySelectorAll('.gallery img');

function filterPhotos(category) {
    filterButtons.forEach((button) => {
        button.classList.toggle(
            'active',
            button.dataset.filter === category
        );
    });

    photos.forEach((photo) => {
        const isVisible =
            category === 'all' ||
            photo.dataset.category === category;

        photo.style.display = isVisible ? 'block' : 'none';
    });
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterPhotos(button.dataset.filter);
    });
});

filterPhotos('all');

function openLightbox(photo) {
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');

    closeButton.focus();
}

function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
}

function changePhoto(direction) {
    const visiblePhotos = Array.from(photos).filter((photo) => {
        return photo.style.display !== 'none';
    });

    if (visiblePhotos.length === 0) {
        return;
    }

    const currentIndex = visiblePhotos.findIndex((photo) => {
        return photo.src === lightboxImage.src;
    });

    const newIndex =
        (currentIndex + direction + visiblePhotos.length) %
        visiblePhotos.length;

    const newPhoto = visiblePhotos[newIndex];

    lightboxImage.src = newPhoto.src;
    lightboxImage.alt = newPhoto.alt;
}

photos.forEach((photo) => {
    photo.addEventListener('click', () => {
        openLightbox(photo);
    });
});

closeButton.addEventListener('click', closeLightbox);

prevButton.addEventListener('click', () => {
    changePhoto(-1);
});

nextButton.addEventListener('click', () => {
    changePhoto(1);
});

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('open')) {
        return;
    }

    if (event.key === 'Escape') {
        closeLightbox();
    } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        changePhoto(1);
    } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        changePhoto(-1);
    }
});
