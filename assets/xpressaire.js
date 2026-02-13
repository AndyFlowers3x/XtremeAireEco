/* ============================================
   XpressAire HVAC - Main JavaScript
   Shopify Online Store 2.0
   ============================================ */

(function() {
  'use strict';

  /* --- Scroll Fade-In Observer --- */
  const initScrollAnimations = () => {
    const elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => observer.observe(el));
  };

  /* --- Sticky Header Shadow --- */
  const initStickyHeader = () => {
    const header = document.querySelector('.site-header');
    if (!header) return;

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    }, { passive: true });
  };

  /* --- Cart Drawer --- */
  const initCartDrawer = () => {
    const drawer = document.querySelector('.cart-drawer');
    const overlay = document.querySelector('.cart-drawer-overlay');
    const openBtns = document.querySelectorAll('[data-cart-toggle]');
    const closeBtn = document.querySelector('.cart-drawer__close');

    if (!drawer) return;

    const openCart = () => {
      drawer.classList.add('is-open');
      overlay.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    };

    const closeCart = () => {
      drawer.classList.remove('is-open');
      overlay.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    openBtns.forEach(btn => btn.addEventListener('click', openCart));
    if (closeBtn) closeBtn.addEventListener('click', closeCart);
    if (overlay) overlay.addEventListener('click', closeCart);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeCart();
    });

    window.XpressAire = window.XpressAire || {};
    window.XpressAire.openCart = openCart;
    window.XpressAire.closeCart = closeCart;
  };

  /* --- Add to Cart with Animation --- */
  const initAddToCart = () => {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-add-cart');
      if (!btn) return;

      const form = btn.closest('form');
      if (!form) return;

      e.preventDefault();
      btn.disabled = true;
      const originalText = btn.textContent;
      btn.textContent = 'Agregando...';

      const formData = new FormData(form);
      const data = {
        items: [{
          id: formData.get('id'),
          quantity: parseInt(formData.get('quantity') || 1)
        }]
      };

      fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      .then(response => response.json())
      .then(() => {
        btn.classList.add('added');
        btn.textContent = '✓ Agregado';

        updateCartCount();
        if (window.XpressAire && window.XpressAire.openCart) {
          updateCartDrawer();
          window.XpressAire.openCart();
        }

        setTimeout(() => {
          btn.classList.remove('added');
          btn.textContent = originalText;
          btn.disabled = false;
        }, 2000);
      })
      .catch(err => {
        console.error('Error adding to cart:', err);
        btn.textContent = 'Error - Reintentar';
        btn.disabled = false;
        setTimeout(() => { btn.textContent = originalText; }, 2000);
      });
    });
  };

  /* --- Update Cart Count Badge --- */
  const updateCartCount = () => {
    fetch('/cart.js')
      .then(res => res.json())
      .then(cart => {
        const badges = document.querySelectorAll('.header__cart-count');
        badges.forEach(badge => {
          badge.textContent = cart.item_count;
          badge.style.display = cart.item_count > 0 ? 'flex' : 'none';
          badge.style.animation = 'none';
          badge.offsetHeight;
          badge.style.animation = 'popIn 0.3s ease';
        });
      });
  };

  /* --- Update Cart Drawer Contents --- */
  const updateCartDrawer = () => {
    fetch('/cart.js')
      .then(res => res.json())
      .then(cart => {
        const itemsContainer = document.querySelector('.cart-drawer__items');
        const totalPrice = document.querySelector('.cart-drawer__total-price');
        const checkoutBtn = document.querySelector('.cart-drawer__checkout');

        if (!itemsContainer) return;

        if (cart.items.length === 0) {
          itemsContainer.innerHTML = `
            <div class="cart-drawer__empty">
              <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
              <p>Tu carrito está vacío</p>
            </div>`;
          if (checkoutBtn) checkoutBtn.style.display = 'none';
        } else {
          let html = '';
          cart.items.forEach(item => {
            const price = (item.final_line_price / 100).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
            html += `
              <div class="cart-item" data-key="${item.key}">
                <div class="cart-item__image">
                  <img src="${item.featured_image.url || item.image}" alt="${item.title}" loading="lazy" width="72" height="72">
                </div>
                <div class="cart-item__details">
                  <div class="cart-item__title">${item.product_title}</div>
                  <div class="cart-item__price">${price}</div>
                  <div class="cart-item__qty">
                    <button onclick="XpressAire.updateItem('${item.key}', ${item.quantity - 1})" aria-label="Reducir cantidad">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="XpressAire.updateItem('${item.key}', ${item.quantity + 1})" aria-label="Aumentar cantidad">+</button>
                  </div>
                </div>
              </div>`;
          });
          itemsContainer.innerHTML = html;
          if (checkoutBtn) checkoutBtn.style.display = '';
        }

        if (totalPrice) {
          totalPrice.textContent = (cart.total_price / 100).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
        }
      });
  };

  /* --- Update Cart Item Quantity --- */
  window.XpressAire = window.XpressAire || {};
  window.XpressAire.updateItem = (key, quantity) => {
    fetch('/cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: key, quantity: Math.max(0, quantity) })
    })
    .then(res => res.json())
    .then(() => {
      updateCartDrawer();
      updateCartCount();
    });
  };

  /* --- Mobile Navigation --- */
  const initMobileNav = () => {
    const toggle = document.querySelector('.header__menu-toggle');
    const nav = document.querySelector('.mobile-nav');
    const overlay = document.querySelector('.mobile-nav-overlay');
    const close = document.querySelector('.mobile-nav__close');

    if (!toggle || !nav) return;

    const openNav = () => {
      nav.classList.add('is-open');
      if (overlay) overlay.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    };

    const closeNav = () => {
      nav.classList.remove('is-open');
      if (overlay) overlay.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    toggle.addEventListener('click', openNav);
    if (close) close.addEventListener('click', closeNav);
    if (overlay) overlay.addEventListener('click', closeNav);
  };

  /* --- Predictive Search --- */
  const initPredictiveSearch = () => {
    const input = document.querySelector('.predictive-search__input');
    const results = document.querySelector('.predictive-search__results');
    if (!input || !results) return;

    let debounceTimer;

    input.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      const query = input.value.trim();

      if (query.length < 2) {
        results.classList.remove('is-open');
        return;
      }

      debounceTimer = setTimeout(() => {
        fetch(`/search/suggest.json?q=${encodeURIComponent(query)}&resources[type]=product&resources[limit]=6`)
          .then(res => res.json())
          .then(data => {
            const products = data.resources.results.products || [];
            if (products.length === 0) {
              results.innerHTML = '<div style="padding:20px;text-align:center;color:#6B7280;">No se encontraron resultados</div>';
            } else {
              let html = '';
              products.forEach(product => {
                const price = parseFloat(product.price).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
                html += `
                  <a href="${product.url}" class="predictive-search__result-item">
                    <div class="predictive-search__result-image">
                      <img src="${product.featured_image.url}" alt="${product.title}" width="48" height="48" loading="lazy">
                    </div>
                    <div>
                      <div class="predictive-search__result-title">${product.title}</div>
                      <div class="predictive-search__result-price">${price}</div>
                    </div>
                  </a>`;
              });
              results.innerHTML = html;
            }
            results.classList.add('is-open');
          });
      }, 300);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.predictive-search')) {
        results.classList.remove('is-open');
      }
    });
  };

  /* --- Testimonials Slider --- */
  const initTestimonialsSlider = () => {
    const track = document.querySelector('.testimonials-track');
    const dots = document.querySelectorAll('.testimonials-dot');
    if (!track || !dots.length) return;

    let currentSlide = 0;
    const slidesPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
    const totalSlides = track.children.length;
    const maxSlide = Math.max(0, totalSlides - slidesPerView);

    const goToSlide = (index) => {
      currentSlide = Math.min(index, maxSlide);
      const offset = -(currentSlide * (100 / slidesPerView));
      track.style.transform = `translateX(${offset}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
    };

    dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));

    let autoplay = setInterval(() => {
      goToSlide(currentSlide >= maxSlide ? 0 : currentSlide + 1);
    }, 5000);

    track.closest('.testimonials-slider').addEventListener('mouseenter', () => clearInterval(autoplay));
    track.closest('.testimonials-slider').addEventListener('mouseleave', () => {
      autoplay = setInterval(() => {
        goToSlide(currentSlide >= maxSlide ? 0 : currentSlide + 1);
      }, 5000);
    });
  };

  /* --- Sticky Add to Cart (Mobile) --- */
  const initStickyATC = () => {
    const stickyBar = document.querySelector('.sticky-atc');
    const addToCartSection = document.querySelector('.product-form');
    if (!stickyBar || !addToCartSection) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          stickyBar.classList.add('is-visible');
        } else {
          stickyBar.classList.remove('is-visible');
        }
      });
    }, { threshold: 0 });

    observer.observe(addToCartSection);
  };

  /* --- Quantity Selector --- */
  const initQuantitySelectors = () => {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qty-btn]');
      if (!btn) return;

      const wrapper = btn.closest('[data-qty-wrapper]');
      const input = wrapper.querySelector('input');
      const current = parseInt(input.value) || 1;
      const action = btn.dataset.qtyBtn;

      if (action === 'minus' && current > 1) {
        input.value = current - 1;
      } else if (action === 'plus') {
        input.value = current + 1;
      }
    });
  };

  /* --- Initialize Everything --- */
  const init = () => {
    initScrollAnimations();
    initStickyHeader();
    initCartDrawer();
    initAddToCart();
    initMobileNav();
    initPredictiveSearch();
    initTestimonialsSlider();
    initStickyATC();
    initQuantitySelectors();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
