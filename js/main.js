function vaildateData() {
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");


    result.setAttribute("class", "alert alert-danger text-center");


    if (user == "" && email == "" && pass == "" && confirm == "") {
        result.innerHTML = "Enter Valid Data";
        return false;

    } else if (user.lenght < 5 || user.lenght > 15) {
        result.innerHTML = "Enter 5-15 character in name";
        return false;
    } else if (email.indexOf("@", 2) == -1 || email.indexOf(".com") == -1) {
        result.innerHTML = "Enter vaild Email";
        return false;

    } else if (pass.lenght < 8) {
        result.innerHTML = "Enter password";
        return false;
    } else if (confirm != pass) {
        result.innerHTML = "mathed pass";
        return false;
    } else {
        return true;
    }
}