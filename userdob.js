



var day = prompt("Enter your birth day (1-31)");
var month = prompt("Enter your birth month (1-12)");
var year = prompt("Enter your birth year (YYYY)");

var birthDate = new Date(year, month - 1, day);
var today = new Date();

var ageInMilliseconds = today - birthDate;
var ageInDays = Math.floor(ageInMilliseconds / (1000 * 60 * 60 * 24));
var ageInYears = Math.floor(ageInDays / 365.25);
var ageInMonths = Math.floor((ageInDays % 365.25) / 30.44);
var remainingDays = Math.floor(ageInDays % 30.44);

var ageInHours = Math.floor(ageInMilliseconds / (1000 * 60 * 60));
var ageInMinutes = Math.floor(ageInMilliseconds / (1000 * 60));
var ageInSeconds = Math.floor(ageInMilliseconds / 1000);

console.log("Birth Date: " + day + "/" + month + "/" + year);
console.log("Today's Date: " + today.toLocaleDateString());
console.log("Today's Time: " + today.toLocaleTimeString());
console.log("\n--- Your Age ---");
console.log("Years: " + ageInYears);
console.log("Months: " + ageInMonths);
console.log("Days: " + remainingDays);
console.log("Hours: " + ageInHours);
console.log("Minutes: " + ageInMinutes);
console.log("Seconds: " + ageInSeconds);









