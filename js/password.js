const pass = true;
const correctPassword = "GJW9";
const redirectURL = "https://youtu.be/Bsp712nECmg?list=RDBsp712nECmg";

if (pass === true) {

    const confirmation = confirm(
        "Wach nta wydadi 7a9iiiii9i");

    if (confirmation) {
        const password = prompt("🔒 Enter the password to access the website:");

        if (password === correctPassword) {
            alert("Mer7ba biiiik");
        } else {
            window.location.replace(redirectURL);
        }

    } else {
        window.location.replace(redirectURL);
    }

} else {
    window.location.replace(redirectURL);
}