function validation() {
    let name = document.getElementById("name").value;   
    let pass = document.getElementById("password").value;
    let email = document.getElementById("email").value;   
    let confirmPass = document.getElementById("confirm").value;
    document.getElementById("nameerror").innerText ="";
    document.getElementById("emailerror").innerText ="";
    document.getElementById("passerror").innerText ="";
    document.getElementById("confirmerror").innerText ="";
    let invalid = true;

    if (name === "") {
        document.getElementById("nameerror").innerText = "Name is required!";
        return false;
    }
    
    if (email === "") {
        document.getElementById("emailerror").innerText = "Email is required!";
        return false;
    }
    else if(!email.includes("@")){
        document.getElementById("emailerror").innerText = "Invalid email!";
        return false;

    }

    if (pass.length < 8) {
        document.getElementById("passerror").innerText = "Password must be at least 8 charcters";
        return false;
    }
    
    if (pass.length > 20) {
        document.getElementById("passerror").innerText = "Password must be less than 20 charcters";
        return false;
    }

    if (pass !== confirmPass) {
        document.getElementById("confirmerror").innerText = "Passwords do not match!";
        return false;
    }
    return true;
}

function loginvalidation() {
    let pass = document.getElementById("password").value;
    let email = document.getElementById("email").value;
    document.getElementById("emailerror").innerText ="";
    document.getElementById("passerror").innerText ="";
    if (email === "") {
        document.getElementById("emailerror").innerText = "Email is required!";
        return false;
    }
    else if(!email.includes("@")){
        document.getElementById("emailerror").innerText = "Invalid email!";
        return false;

    }

    if (pass.length < 8) {
        document.getElementById("passerror").innerText = "Password must be at least 8 charcters";
        return false;
    }
    
    if (pass.length > 20) {
        document.getElementById("passerror").innerText = "Password must be less than 20 charcters";
        return false;
    }
}