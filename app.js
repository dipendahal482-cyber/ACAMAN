if (localStorage.getItem("ok") === "1") {
  showHome();
}

document.getElementById("loginBtn").onclick = function () {
  var u = document.getElementById("user").value;
  var p = document.getElementById("pass").value;

  if (u === "student" && p === "1234") {
    localStorage.setItem("ok", "1");
    showHome();
  } else {
    document.getElementById("msg").innerText = "Wrong login";
  }
};

function showHome() {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("homeBox").style.display = "block";
}

document.getElementById("logoutBtn").onclick = function () {
  localStorage.removeItem("ok");
  document.getElementById("homeBox").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
};
