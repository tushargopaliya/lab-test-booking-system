document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const booking = {
        name: document.getElementById("name").value,
        test: document.getElementById("test").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value
    };

    localStorage.setItem("booking", JSON.stringify(booking));
    window.location.href = "confirm.html";
});
