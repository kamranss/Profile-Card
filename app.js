// super simple js; a bit messy by design

document.addEventListener('DOMContentLoaded', function () {
  
// get stuff
var nm = document.getElementById('nm');
var ttl = document.getElementById('ttl');
var nameInput = document.getElementById('nameInput');
var titleInput = document.getElementById('titleInput');
var btnUpdate = document.getElementById('btnUpdate');
var btnHobby = document.getElementById('btnHobby');
var hobbyOut = document.getElementById('hobbyOut');
var viewsOut = document.getElementById('viewsOut');
var chkFloat = document.getElementById('chkFloat');
var profCard = document.getElementById('profCard');
var pfpImg = document.getElementById('pfpImg');

// a small list to pick from
var hobbies = ['reading', 'gaming', 'hiking', 'drawing', 'basketball', 'cooking', 'piano'];

// closure to count profile views
function makeCounter(){
  var n = 0;
  return function(){
    n = n + 1;
    return n;
  }
}
var countView = makeCounter();

// update name/title
btnUpdate.addEventListener('click', function(){
  var newName = (nameInput.value || '').trim();
  var newTitle = (titleInput.value || '').trim();

  if (newName !== '') {
    nm.textContent = newName;
  }
  if (newTitle !== '') {
    ttl.textContent = newTitle;
  }

  // bump views when updating
  var v = countView();
  viewsOut.textContent = v;
});

// random hobby
btnHobby.addEventListener('click', function(){
  var idx = Math.floor(Math.random() * hobbies.length);
  hobbyOut.textContent = hobbies[idx];

  var v2 = countView();
  viewsOut.textContent = v2;
});

// toggle float layout
chkFloat.addEventListener('change', function(e){
  if (e.target.checked) {
    profCard.classList.add('floaty');
  } else {
    profCard.classList.remove('floaty');
  }
});

// click image also counts as a view (arrow function demo)
pfpImg.addEventListener('click', () => {
  var v3 = countView();
  viewsOut.textContent = v3;
});



});

