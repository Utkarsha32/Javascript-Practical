function validateForm() {
    const roll_no = document.getElementById("roll_no").value;
    const mobile_no = document.getElementById("mobile_no").value;
    const password = document.getElementById("password").value;
  
    console.log("Validating form...");
  
  
    if (isNaN(roll_no) || roll_no === "") {
      console.log("Invalid Roll No");
      alert("Please enter a valid numeric Roll No.");
      return false;
    }
  
  
     if (isNaN(mobile_no) || mobile_no.length !== 10) {
      console.log("Invalid Mobile No");
      alert("Please enter a valid 10-digit mobile number.");
      return false;
    } 
  
  
    if (password.length < 6) {
      console.log("Weak Password");
      alert("Password must be at least 6 characters long.");
      return false;
    }
  
  
    console.log("Form submitted successfully!");
    return true;
  }