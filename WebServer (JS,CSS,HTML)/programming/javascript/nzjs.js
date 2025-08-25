//Name Reversal
//--------------------------------------------------------------------------------------------
stopWatchInterval = null
stopWatchValue = 0



// This is a comment in javascript
// This code processes the form and outputs a greeting after reading
// the values in the form field
console.log("Executing javascript");
// Build the reversed name
function reverseName() { // Executed when button is clicked   
    console.log("Executing reversename");
    // retrieve the value of the first name and last name field
    firstName = document.getElementById("firstName").value;
    console.log(firstName)
    lastName = document.getElementById("lastName").value;
    console.log(lastName)
    // Build a new string og the reversed name
    let reversedName = lastName.concat(", ", firstName);
    // create an object of the output field
    let outputParagraphField = document.getElementById('outputParagraph')
    //document.getElementById("outputParagraph").innerHTML = reversedName;
    // insert text into the paragraph and change the style
    outputParagraphField.innerHTML=reversedName
}

function reset() {  // Reset the form by clearing the fields
    document.getElementById("firstName").value = "";
    document.getElementById("lastName").value = ""; 
    document.getElementById('outputParagraph').innerHTML = "&nbsp;";  // clear the contents of the paragraph
    document.getElementById('outputParagraph').style.backgroundColor='unset';  //remove the color
}





//Counter
//--------------------------------------------------------------------------------------------




number = 0
let up
function addone(){
    let numberfield = document.getElementById('output').textContent
    number = Number(numberfield)
    number++
    output.innerHTML=number
}
function minusone(){
    let numberfield = document.getElementById('output').textContent
    number = Number(numberfield)
    number--
    output.innerHTML=number
    if (number<0){
        window.alert("Can not be below 0")
        number = 0
        output.innerHTML=number
    }
}    
//Stopwatch
//--------------------------------------------------------------------------------------------




//Timer
//--------------------------------------------------------------------------------------------

 
// Defining showTime funcion
function showTime() {
    // Getting current time and date
    let time = new Date();
    let hour = time.getHours();
    let min = time.getMinutes();
    let sec = time.getSeconds();
    am_pm = "AM";
 
    // Setting time for 12 Hrs format (I'm not doing the 24 hour version)
    if (hour >= 12) {
        if (hour > 12) hour -= 12;
        am_pm = "PM";
    } else if (hour == 0) {
        hr = 12;
        am_pm = "AM";
    }
 
    //This ensures the for the time that the time is 00:00:00 there are no errors displayed. 
    hour = hour < 10 ? "0" + hour : hour;
    min = min < 10 ? "0" + min : min;
    sec = sec < 10 ? "0" + sec : sec;
    
    //Concatanates the final product together
    let currentTime =
        hour +
        ":" +
        min +
        ":" +
        sec +
        am_pm;
 
    // Displaying the time
    document.getElementById(
        "clock"
    ).innerHTML = currentTime;
}
if (document.getElementById("clock")) { 
    setInterval(showTime, 1000);
    showTime();
}


/*********************************************************/
/* Stopwatch */
/*********************************************************/
function tickWatch() { 
    stopWatchValue++
    document.getElementById("watchTrackerLabel").innerHTML = stopWatchValue
}

function startWatch() { 
    stopWatch(true)
    stopWatchInterval = setInterval(() => {
        tickWatch()
    }, 1000)
}

function stopWatch(Display) { 
    if (Display == null) { 
        document.getElementById("watchTrackerLabel").innerHTML = stopWatchValue
    }
    if (stopWatchInterval) {
        clearInterval(stopWatchInterval)
    }
}

function resetWatch() {
    stopWatchValue = 0
    if (stopWatchInterval) {
        clearInterval(stopWatchInterval)
    }
    document.getElementById("watchTrackerLabel").innerHTML = 0 

}