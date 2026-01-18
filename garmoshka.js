const lang = navigator.language;
window.drop_Menu=function(e){
let dropdown = e.parentNode.getElementsByClassName('dropdown-content')[0];
dropdown.classList.toggle("show");
}