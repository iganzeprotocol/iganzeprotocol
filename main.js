document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Highlight active page
    const currentPath = window.location.pathname;
    const navItems = document.querySelectorAll('.nav-links a');

    navItems.forEach(item => {
        if (item.getAttribute('href') === currentPath.split('/').pop() || (currentPath === '/' && item.getAttribute('href') === 'index.html')) {
            item.classList.add('active');
        }
    });

    // Gallery Lightbox Logic
    const galleryImages = document.querySelectorAll('.gallery-item img');
    const lightbox = document.getElementById('lightbox');

    if (lightbox && galleryImages.length > 0) {
        const lightboxImg = document.getElementById('lightbox-img');
        const downloadBtn = document.getElementById('download-btn');
        const closeBtn = document.querySelector('.close-lightbox');
        const prevBtn = document.querySelector('.prev');
        const nextBtn = document.querySelector('.next');

        let currentIndex = 0;

        function showImage(index) {
            if (index >= galleryImages.length) currentIndex = 0;
            else if (index < 0) currentIndex = galleryImages.length - 1;
            else currentIndex = index;

            const img = galleryImages[currentIndex];
            lightboxImg.src = img.src;
            // For download, we use the same src
            downloadBtn.href = img.src;

            // Extract filename for download attribute
            const filename = img.src.split('/').pop();
            downloadBtn.setAttribute('download', filename);
        }

        function openLightbox(index) {
            lightbox.style.display = 'block';
            showImage(index);
            document.body.style.overflow = 'hidden'; // Disable scroll
        }

        function closeLightbox() {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto'; // Enable scroll
        }

        // Event Listeners for Images
        galleryImages.forEach((img, index) => {
            img.addEventListener('click', () => {
                openLightbox(index);
            });
        });

        // Controls
        closeBtn.addEventListener('click', closeLightbox);

        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex + 1);
        });

        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex - 1);
        });

        // Close on outside click
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Keyboard Navigation
        document.addEventListener('keydown', (e) => {
            if (lightbox.style.display === 'block') {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowRight') showImage(currentIndex + 1);
                if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
            }
        });
    }
});
