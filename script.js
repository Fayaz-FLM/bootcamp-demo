const btn = document.getElementById('animateBtn');
const container = document.querySelector('.container');
const gridItems = document.querySelectorAll('.grid-item');

btn.addEventListener('click', () => {
  container.style.background = 'linear-gradient(135deg, #FFDEE9, #B5FFFC)';
  btn.innerText = 'Activated!';
  btn.disabled = true;

  gridItems.forEach((item, index) => {
    setTimeout(() => {
      item.style.transform = 'scale(1.1)';
      item.style.backgroundColor = '#c8e7ff';
      setTimeout(() => {
        item.style.transform = 'scale(1)';
      }, 400);
    }, index * 300);
  });
});
