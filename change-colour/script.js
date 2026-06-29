function changeColor() {
  const box = document.getElementById("box");

  if (box.style.backgroundColor === "black") {
    box.style.backgroundColor = "red";
    box.style.borderColor = "red";
  } else {
    box.style.backgroundColor = "black";
    box.style.borderColor = "black";
  }
}
