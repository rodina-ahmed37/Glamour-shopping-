 let layout = localStorage.getItem('layout'); 

const layoutToggle = document.querySelector('#layout');

const enablelayout = () => {
  document.body.classList.add('layout');
  localStorage.setItem('layout', 'enabled');
}
const disablelayout = () => {
  document.body.classList.remove('layout');
  localStorage.setItem('layout', null);
}
 
if (layout === 'enabled') {
  enablelayout();
}
layoutToggle.addEventListener('click', () => {
  layout = localStorage.getItem('layout'); 
  if (layout !== 'enabled') {
    enablelayout();
  } else {  
    disablelayout(); 
  }
});