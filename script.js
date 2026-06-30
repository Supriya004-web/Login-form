function togglePassword(){
    let pass=document.querySelector("#pass");
    let eye=document.querySelector("#eye");
    if(pass.type === "password"){
        pass.type = "text";
        eye.classList.remove("fa-eye");
        eye.classLast.add("fa-eye-slash");
    }
    else{
        pass.type = "password";
        eye.classList.remove("fa-eye");
        eye.classLast.add("fa-eye-slash");
    }
}

function startLogin(){
    let username=document.querySelector("#name").value;
    let email=document.querySelector("#emails").value;
    let password=document.querySelector("#pass").value;
    if(username==""){
        alert("Username is required ");
    }
    else if(email==""){
        alert("Email is required");

    }
    else if(!email.includes("@") || !email.includes(".")){
        alert("Invalid Email");
    }
    
    else if(password==""){
        alert("Password is required ");
    }
    else if(password.length < 6){
        alert("Password must be atleast six characters ");
    }
    else if(username !="" && email !="" && password !="" ){
        alert("Login Successfully ");
    }
    
    else{
        alert("Invalid password or email or username ");
    }

document.querySelector("#result").innerHTML="Hello "+username; 
}



