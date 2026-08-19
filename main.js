import './assets/scss/all.scss';
import 'bootstrap/dist/js/bootstrap.min.js';  

console.log('Hello world');

// Pagination：點擊頁碼時切換 active 樣式
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.pagination').forEach((pagination) => {
    const items = pagination.querySelectorAll('.page-item');

    items.forEach((item) => {
      const link = item.querySelector('.page-link');
      if (!link) return;

      if (link.hasAttribute('aria-label')) return;

      link.addEventListener('click', (e) => {
        e.preventDefault();
        items.forEach((el) => el.classList.remove('active'));
        item.classList.add('active');
      });
    });
  });
});
