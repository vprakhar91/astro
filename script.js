
const sizeBtns = document.querySelectorAll('.size-opt');

sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
  
        sizeBtns.forEach(b => b.classList.remove('active'));
      
        btn.classList.add('active');
    });
});

const colorTiles = document.querySelectorAll('.color-tile');

colorTiles.forEach(tile => {
    tile.addEventListener('click', () => {
        colorTiles.forEach(t => t.classList.remove('active'));
        tile.classList.add('active');
        
       
        console.log("Selected color:", tile.dataset.color);
    });
});

const mainBtn = document.querySelector('.btn-primary');
mainBtn.addEventListener('mouseenter', () => {
    mainBtn.style.transform = 'translateY(-3px)';
});
mainBtn.addEventListener('mouseleave', () => {
    mainBtn.style.transform = 'translateY(0)';
});