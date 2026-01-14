const toggleBtn = document.querySelector(".cut-btn");
const toggleBtnIcon = document.querySelector(".cut-btn i");
const downMenu = document.querySelector(".down_menu");

toggleBtn.onclick = function () {
  downMenu.classList.toggle("open");
  const isOpen = downMenu.classList.contains("open");

  toggleBtnIcon.classList = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
};
function openNewFile1() {
  var url = "gallary.html";
  window.open(url, "_self");
}

function openNewFile2() {
  var url = "Shivneri.html";
  window.open(url, "_self");
}
function openNewFile3() {
  var url = "raigad.html";
  window.open(url, "_self");
}
function openNewFile4() {
  var url = "sinhagad.html";
  window.open(url, "_self");
}
function openNewFile5() {
  var url = "sinhagad.html";
  window.open(url, "_self");
}
function openNewFile6() {
  var url = "Pratapgad.html";
  window.open(url, "_self");
}
function openNewFile7() {
  var url = "Panhala.html";
  window.open(url, "_self");
}
function openNewFile8() {
  var url = "Vijaydurg.html";
  window.open(url, "_self");
}
function openNewFile9() {
  var url = "Torna.html";
  window.open(url, "_self");
}
function openNewFile10() {
  var url = "Janjira.html";
  window.open(url, "_self");
}
function openNewFile11() {
  var url = "Lohagad.html";
  window.open(url, "_self");
}
function openNewFile12() {
  var url = "Malhargad.html";
  window.open(url, "_self");
}
function openNewFile13() {
  var url = "Purandar.html";
  window.open(url, "_self");
}

// about btn scroll
function scrollToDiv1() {
  var element = document.getElementById("main-bio div");
  element.scrollIntoView({ behavior: "smooth" });
}

