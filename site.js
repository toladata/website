const place = document.querySelector('#place');
function showResults() {
  const [contacts, sessions] = [['2,480',36],['1,460',21],['1,020',15]][place.selectedIndex];
  document.querySelector('#contacts').textContent = contacts;
  document.querySelector('#sessions').textContent = sessions;
}
place.addEventListener('change',showResults);
showResults();
