const clock = document.getElementById('clock');

setInterval(() => {
  const date = new Date();
  const currentHour = date.getHours();
  const currentMinutes = date.getMinutes();
  const currentSeconds = date.getSeconds();

  const formattedTime = `${currentHour}:${currentMinutes}:${currentSeconds}`;
  clock.innerText = formattedTime;
}, 1000);

// KEYBOARD EVENTS                 // MOUSE EVENTS

// onchange                        // click
// keypress                        // doubleclick
// keyup                           // onmouseover
// onmouserelease
// right / left click
// scroll

const inputBox = document.getElementById('datasource');
inputBox.addEventListener('change', (e) => {
  const data = e.target.value;
  console.log(data);
  inputBox.value = '';
});