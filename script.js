let imgObj = null;
imgObj = document.getElementById('ball')
function init() {
    imgObj.style.position = 'relative';
    imgObj.style.left = '0px';
}
function myFunction() {
    imgObj.style.left = parseInt(imgObj.style.left) + 20 + 'px';
}
window.onload = init();