function moveNo() {
  const noBtn = document.querySelector('.no');

  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 100);

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

function yesClick() {
  window.location.href = "yes.html";
}

