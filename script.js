/* MimoNails landing page interactions (no frameworks) */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function setYear() {
  const el = $('[data-year]');
  if (el) el.textContent = String(new Date().getFullYear());
}

function initHeader() {
  const header = $('[data-header]');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 6);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileMenu() {
  const btn = $('[data-menu-btn]');
  const nav = $('[data-nav]');
  if (!btn || !nav) return;

  const close = () => {
    nav.classList.remove('is-open');
    btn.setAttribute('aria-label', 'Mở menu');
    document.body.classList.remove('no-scroll');
  };

  const open = () => {
    nav.classList.add('is-open');
    btn.setAttribute('aria-label', 'Đóng menu');
    document.body.classList.add('no-scroll');
  };

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.contains('is-open');
    if (isOpen) close();
    else open();
  });

  // Close menu after clicking a link (mobile)
  $$('.nav__link', nav).forEach((a) => a.addEventListener('click', close));

  // Close on Escape
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

function initToTop() {
  const btn = $('[data-to-top]');
  if (!btn) return;

  const onScroll = () => {
    btn.classList.toggle('is-visible', window.scrollY > 450);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initGalleryFilter() {
  const chipsWrap = $('[data-gallery]');
  const masonry = $('[data-masonry]');
  if (!chipsWrap || !masonry) return;

  const chips = $$('[data-filter]', chipsWrap);
  const items = $$('[data-tags]', masonry);

  const setActive = (chip) => {
    chips.forEach((c) => c.classList.toggle('is-active', c === chip));
  };

  const applyFilter = (filter) => {
    items.forEach((it) => {
      const tags = (it.getAttribute('data-tags') || '').split(',').map((t) => t.trim());
      const ok = filter === 'all' || tags.includes(filter);
      it.style.display = ok ? '' : 'none';
    });
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.getAttribute('data-filter') || 'all';
      setActive(chip);
      applyFilter(filter);
    });
  });
}

function initGalleryLightbox() {
  const lightbox = $('[data-lightbox]');
  const lightboxImg = $('[data-lightbox-img]');
  const lightboxCaption = $('[data-lightbox-caption]');
  const lightboxClose = $('[data-lightbox-close]');
  const galleryItems = $$('[data-gallery-item]');

  if (!lightbox || !lightboxImg || !lightboxCaption) return;

  const openLightbox = (img, caption) => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || '';
    lightboxCaption.textContent = caption || img.alt || '';
    lightbox.classList.add('is-open');
    document.body.classList.add('no-scroll');
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  };

  galleryItems.forEach((item) => {
    const img = item.querySelector('[data-gallery-img]');
    const caption = item.querySelector('.shot__cap');
    
    if (img) {
      item.addEventListener('click', () => {
        const captionText = caption ? caption.textContent.trim() : '';
        openLightbox(img, captionText);
      });
    }
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
}

function formatDateTimeLocal(value) {
  // value format: "YYYY-MM-DDTHH:mm"
  if (!value) return '';
  const [datePart, timePart] = value.split('T');
  if (!datePart || !timePart) return value;
  const [yyyy, mm, dd] = datePart.split('-');
  return `${dd}/${mm}/${yyyy} ${timePart}`;
}

function buildBookingMessage(formData) {
  const name = formData.get('name')?.toString().trim();
  const phone = formData.get('phone')?.toString().trim();
  const service = formData.get('service')?.toString().trim();
  const datetime = formatDateTimeLocal(formData.get('datetime')?.toString().trim());
  const note = formData.get('note')?.toString().trim();

  const lines = [
    'MimoNails ơi, mình muốn đặt lịch:',
    `- Họ tên: ${name || ''}`,
    `- SĐT: ${phone || ''}`,
    `- Dịch vụ: ${service || ''}`,
    `- Thời gian: ${datetime || ''}`,
  ];
  if (note) lines.push(`- Ghi chú: ${note}`);
  lines.push('', 'MimoNails xác nhận giúp mình nha. Cảm ơn!');
  return lines.join('\n');
}

function initBookingForm() {
  const form = $('[data-booking-form]');
  const hint = $('[data-form-hint]');
  const copyBtn = $('[data-copy]');
  if (!form) return;

  // TODO: thay các link này bằng link thật của tiệm
  const CONTACT = {
    // Zalo OA / Zalo chat: thường dùng link dạng https://zalo.me/<sđt> hoặc zalo.me/<id>
    zalo: 'https://zalo.me/0900000000',
    // Facebook Page / Messenger: có thể dùng link page hoặc m.me/<page>
    messenger: 'https://m.me/',
    // WhatsApp: https://wa.me/<countrycode+number>
    whatsapp: 'https://wa.me/',
  };

  const channelLinks = {
    zalo: $('[data-channel="zalo"]'),
    messenger: $('[data-channel="messenger"]'),
    whatsapp: $('[data-channel="whatsapp"]'),
  };

  const updateChannelLinks = (message) => {
    const encoded = encodeURIComponent(message);
    if (channelLinks.zalo) channelLinks.zalo.href = `${CONTACT.zalo}?text=${encoded}`;
    if (channelLinks.messenger) channelLinks.messenger.href = `${CONTACT.messenger}?ref=${encoded}`;
    if (channelLinks.whatsapp) channelLinks.whatsapp.href = `${CONTACT.whatsapp}?text=${encoded}`;
  };

  const showHint = (text, isError = false) => {
    if (!hint) return;
    hint.textContent = text;
    hint.style.color = isError ? 'rgba(188,170,142,.92)' : 'rgba(28,12,17,.62)';
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const msg = buildBookingMessage(fd);

    updateChannelLinks(msg);

    try {
      await navigator.clipboard.writeText(msg);
      showHint('Đã tạo nội dung và copy vào clipboard. Bạn chọn kênh để gửi nhé.');
    } catch {
      showHint('Đã tạo nội dung. Bạn bấm “Copy nội dung” nếu muốn sao chép.', false);
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const fd = new FormData(form);
      const msg = buildBookingMessage(fd);
      updateChannelLinks(msg);
      try {
        await navigator.clipboard.writeText(msg);
        showHint('Đã copy nội dung vào clipboard.');
      } catch {
        showHint('Trình duyệt không cho copy tự động. Bạn hãy copy thủ công từ nội dung đã tạo.', true);
      }
    });
  }
}

function init() {
  setYear();
  initHeader();
  initMobileMenu();
  initToTop();
  initGalleryFilter();
  initGalleryLightbox();
  initBookingForm();
}

document.addEventListener('DOMContentLoaded', init);

