document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const email = document.getElementById("email").value.trim();
    const terms = document.getElementById("terms").checked;

    if (!name || !dob || !gender || !email || !terms) {
      alert("Harap isi semua kolom dan setujui syarat dan ketentuan.");
      return;
    }

    if (name.length < 3) {
      alert("Nama harus memiliki minimal 3 karakter.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("Email harus mengandung '@' dan '.'.");
      return;
    }

    const atIndex = email.indexOf("@");
    const dotIndex = email.lastIndexOf(".");

    if (atIndex > dotIndex || atIndex === 0 || dotIndex === email.length - 1) {
      alert("Format email tidak valid.");
      return;
    }

    if (gender === "") {
      alert("Silakan pilih jenis kelamin.");
      return;
    }

    alert("Pendaftaran berhasil! Terima kasih telah mendaftar.");
    form.reset();
  });
});
