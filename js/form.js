/*
Filename:       form.js
Author:         Eaint Chu Nay Chi
Description:    FED CA2
*/
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("myForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const experience = document.getElementById("experience").value;
    const message = document.getElementById("message").value.trim();

    if (name === "") {
      alert("Please enter your name.");
      return;
    }

    if (email === "") {
      alert("Please enter your email.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("Please enter a valid email address.");
      return;
    }

    if (experience === "Select one" || experience === "") {
      alert("Please select your experience with Myanmar culture.");
      return;
    }

    const switches = [
      document.getElementById("switchFood"),
      document.getElementById("switchFestivals"),
      document.getElementById("switchArts"),
      document.getElementById("switchClothing"),
    ];

    let isSwitchChecked = false;
    for (let i = 0; i < switches.length; i++) {
      if (switches[i].checked) {
        isSwitchChecked = true;
        break;
      }
    }

    if (!isSwitchChecked) {
      alert("Please select at least one cultural interest.");
      return;
    }

    const updatesRadios = document.getElementsByName("updates");
    let isRadioChecked = false;
    for (let i = 0; i < updatesRadios.length; i++) {
      if (updatesRadios[i].checked) {
        isRadioChecked = true;
        break;
      }
    }

    if (!isRadioChecked) {
      alert("Please choose whether you want to receive cultural updates.");
      return;
    }

    if (message === "") {
      alert("Please enter your thoughts or experiences.");
      return;
    }

    alert("✅ Your response has been submitted! Thank you for sharing.");
    form.reset(); // clear the form
  });
});
