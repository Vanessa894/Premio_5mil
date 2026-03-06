const participarBtn = document.getElementById('participarBtn');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');

participarBtn.addEventListener('click', () => {
  modal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
