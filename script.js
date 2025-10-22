// let isSeatAvailable = prompt("Is the seat available? ");

// let hasAadhaarCard = prompt("Do you have an Aadhaar card? ");

// if(isSeatAvailable.toLowerCase=="yes"){
//     console.log('Seat is available');
//     let isAgeAbove50 = prompt("Is the person's age above 50? ");
//     if(isAgeAbove50.toLowerCase=="yes"){
//         console.log('Person is above 50 years of age');
//         let hasAadhaarCard = prompt("Do you have an Aadhaar card? ");
//         if(hasAadhaarCard.toLowerCase=="yes"){
//             console.log('Aadhaar card is available');
//             alert("You are eligible for the seat.");
//         }else{
//             console.log('Aadhaar card is not available');
//         }
//     }
//     else{
//         console.log('Your age is below 50 years');
//     }
// }
// else{
//     console.log('Seat is not available');
// }




const seatAvailable = document.getElementById("seatAvailable");
const ageAbove50 = document.getElementById("ageAbove50");
const hasAadhar = document.getElementById("hasAadhar");
const checkButton = document.getElementById("checkStatus");
const passengerStatus = document.getElementById("status");

checkButton.addEventListener("click", function () {
  let isSeatAvailable = seatAvailable.checked;
  let isAgeAbove50 = ageAbove50.checked;
  let hasAadharCard = hasAadhar.checked;

  // The condition for eligibility is that ALL THREE boxes must be checked (true)
  if (isSeatAvailable && isAgeAbove50 && hasAadharCard) {
    passengerStatus.textContent =
      "✅ Congratulations! You are eligible for the Old Age Free Bus service.";
    passengerStatus.style.color = "green";
  } else {
    // If any of the conditions is false, the user is not eligible
    passengerStatus.textContent =
      "❌ Sorry, you are not eligible. Please ensure all three criteria are met.";
    passengerStatus.style.color = "red";
  }
});
