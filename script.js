

let originalPanel;
let originalRightPanel;

document.addEventListener("DOMContentLoaded", () => {

    originalPanel =
    document.getElementById("left-panel").innerHTML;

    originalRightPanel =
    document.getElementById("right-panel").innerHTML;

});
/* ==========================
   LIVE CLOCK
========================== */
function updateClock(){

    const now = new Date();

    const weekday =
    now.toLocaleDateString(
    'en-US',
    {
        weekday:'long'
    });

    const fullDate =
    now.toLocaleDateString(
    'en-US',
    {
        month:'long',
        day:'numeric',
        year:'numeric'
    });

    const time =
    now.toLocaleTimeString(
    'en-US',
    {
        hour:'numeric',
        minute:'2-digit',
        second:'2-digit'
    });

    const clock =
    document.getElementById(
    "clock"
    );

    if(clock){

        clock.innerHTML =

        weekday +

        " | " +

        fullDate +

        "<br>" +

        time;

    }

}

setInterval(
updateClock,
1000
);

updateClock();

document.addEventListener("DOMContentLoaded", () => {
    updateClock();
    setInterval(updateClock, 1000);
});


/* ==========================
   SEARCH FUNCTION
========================== */

function searchRoom(){

    let searchText =
    document.getElementById(
    "searchBox"
    ).value.toLowerCase();

    if(searchText === ""){

        alert(
        "Please enter a room, office, or facility."
        );

        return;

    }

    if(searchText.includes("clinic")){

        alert(
        "Clinic found. Opening navigation..."
        );

        return;

    }

    if(searchText.includes("library")){

        alert(
        "Library found in Building B - 3rd Floor."
        );

        return;

    }

    if(searchText.includes("admin")){

        alert(
        "Admin Office found in Building B."
        );

        return;

    }

    if(searchText.includes("activity")){

        alert(
        "Activity Center found."
        );

        return;

    }

    alert(
    "Location found: " +
    searchText
    );

}


/* ==========================
   BUILDING BUTTONS
========================== */

function showLocation(location){

    alert(
        "📍 Searching building info for: " + location +
        "\n\n(Will be connected to Firebase Buildings next)"
    );

}

function showBuildings(){

    document.getElementById("left-panel").innerHTML =
    originalPanel;

    document.getElementById("right-panel").innerHTML =
    originalRightPanel;

}


function showBuilding(building){

    if(building === "Building A"){
    document.getElementById("left-panel").innerHTML = `


    <button class=mapback-btn onclick="showBuildings()">
    ← Back to Buildings
    </button>


<h2>Building A Rooms and Facilities</h2>

<h4>3rd Floor</h4>

<div class="room-grid">
    <button>Room 301</button>
    <button>Room 302</button>
    <button>Room 303</button>
    <button>Room 304</button>
    <button>Room 305</button>

</div>

<h4>2nd Floor</h4>

<div class="room-grid">
    <button>Room 201</button>
    <button>Room 202</button>
    <button>Room 203</button>
    <button>Room 204</button>
    <button>Room 205</button>

</div>

<h4>1st Floor</h4>

<div class="room-grid">
    <button>Faculty Room</button>
    <button>Canteen</button>
    
</div>

<h4>Basement Floor</h4>

<div class="room-grid">
    <button>Room ROTC</button>
    <button>Room 215</button>
    
</div>
`;
 

document.getElementById("right-panel").innerHTML = `
<h2>Building A Location</h2>

<div class="locationA">
    <img 
    src="campus-map.jpg"
    class="campus-map">
    
    <div class="pin building-a1" onclick="navigateToMap('Building A')">
    <span>A</span>
    </div>
</div>

<h2>Building A Photo</h2>

<div class="photo">
    <img src="campus-map.jpg">
</div>
`;

    }


     if(building === "Building B"){
    document.getElementById("left-panel").innerHTML = `


    <button class=mapback-btn onclick="showBuildings()">
    ← Back to Buildings
    </button>


<h2>Building A Rooms and Facilities</h2>

<h4>3rd Floor</h4>

<div class="room-grid">
    <button>Room 301</button>
    <button>Room 302</button>
    <button>Room 303</button>
    <button>Room 304</button>
    <button>Room 305</button>

</div>

<h4>2nd Floor</h4>

<div class="room-grid">
    <button>Room 201</button>
    <button>Room 202</button>
    <button>Room 203</button>
    <button>Room 204</button>
    <button>Room 205</button>

</div>

<h4>1st Floor</h4>

<div class="room-grid">
    <button>Registrar Room</button>
    <button>Faculty Office</button>
    
</div>

`;
 


document.getElementById("right-panel").innerHTML = `
<h2>Building B Location</h2>

<div class="locationA">
    <img 
    src="campus-map.jpg"
    class="campus-map">
    
    <div class="pin building-b1" onclick="navigateToMap('Building A')">
    <span>B</span>
    </div>
</div>

<h2>Building B Photo</h2>

<div class="photo">
    <img src="campus-map.jpg">
</div>
`;

}

 if(building === "Building C"){
    document.getElementById("left-panel").innerHTML = `


    <button class=mapback-btn onclick="showBuildings()">
    ← Back to Buildings
    </button>


<h2>Building C Rooms and Facilities</h2>

<h4>3rd Floor</h4>

<div class="room-grid">
    <button>Room 301</button>
    <button>Room 302</button>
    <button>Room 303</button>
    <button>Social Hall 1</button>
    <button>Social Hall 2</button>

</div>

<h4>2nd Floor</h4>

<div class="room-grid">
    <button>Room 201</button>
    <button>Room 202</button>
    <button>Room 203</button>
    <button>Room 204</button>
    <button>Room 205</button>

</div>

<h4>1st Floor</h4>

<div class="room-grid">
    <button>Laboratory 101</button>
    <button>Laboratory 102</button>
    <button>Laboratory 103</button>
    <button>Laboratory 104</button>
    <button>Laboratory 105</button>
    
</div>
`;
 

document.getElementById("right-panel").innerHTML = `
<h2>Building C Location</h2>

<div class="locationA">
    <img 
    src="campus-map.jpg"
    class="campus-map">
    
    <div class="pin building-c1" onclick="navigateToMap('Building C')">
    <span>C</span>
    </div>
</div>

<h2>Building C Photo</h2>

<div class="photo">
    <img src="campus-map.jpg">
</div>
`;

    }

 if(building === "Building D"){
    document.getElementById("left-panel").innerHTML = `


    <button class=mapback-btn onclick="showBuildings()">
    ← Back to Buildings
    </button>


<h2>Building D Rooms and Facilities</h2>



</div>

<h4>2nd Floor</h4>

<div class="room-grid">
    <button>Room 201</button>
    <button>Room 202</button>
    <button>Room 203</button>
    <button>Room 204</button>
    <button>Room 205</button>

</div>

<h4>1st Floor</h4>

<div class="room-grid">
    <button>Room 101</button>
    <button>Room 102</button>
    <button>Room 103</button>
    <button>Room 104</button>
    <button>Room 105</button>
    
</div>

`;
 

document.getElementById("right-panel").innerHTML = `
<h2>Building D Location</h2>

<div class="locationA">
    <img 
    src="campus-map.jpg"
    class="campus-map">
    
    <div class="pin building-d1" onclick="navigateToMap('Building D')">
    <span>D</span>
    </div>
</div>

<h2>Building D Photo</h2>

<div class="photo">
    <img src="campus-map.jpg">
</div>
`;
    }

 if(building === "Building E"){
    document.getElementById("left-panel").innerHTML = `


    <button class=mapback-btn onclick="showBuildings()">
    ← Back to Buildings
    </button>


<h2>Building E Rooms and Facilities</h2>

<h4>2nd Floor</h4>

<div class="room-grid">
    <button>Room 201</button>
    <button>Room 202</button>
    <button>Room 203</button>
    <button>Room 204</button>
    <button>Room 205</button>

</div>

<h4>1st Floor</h4>

<div class="room-grid">
    <button>Room 101</button>
    <button>Room 102</button>
    <button>Room 103</button>
    <button>Room 104</button>
    <button>Room 105</button>
    
</div>

`;
 

document.getElementById("right-panel").innerHTML = `
<h2>Building E Location</h2>

<div class="locationA">
    <img 
    src="campus-map.jpg"
    class="campus-map">
    
    <div class="pin building-e1" onclick="navigateToMap('Building E')">
    <span>E</span>
    </div>
</div>

<h2>Building E Photo</h2>

<div class="photo">
    <img src="campus-map.jpg">
</div>
`;

    }


}

function navigateToMap(building){

    localStorage.setItem(
        "selectedBuilding",
        building
    );

    location.href = "map.html";

}


/*========================
   EVENTS PAGE
========================== */

async function showVenue(venue){

    const snapshot = await getDocs(collection(db, "events"));

    let found = false;

    snapshot.forEach((doc) => {

        const e = doc.data();

        if(e.venue.toLowerCase().includes(venue.toLowerCase())){

            alert(
                "📅 Event Found!\n\n" +
                e.name +
                "\n" +
                e.date +
                "\n" +
                e.venue
            );

            found = true;
        }
    });

    if(!found){
        alert("No event found for: " + venue);
    }
}


/* ==========================
   FEEDBACK PAGE
========================== */

function submitFeedback(){
    alert("Thank you for your feedback!");
}

/* ==========================
   ZOOM FUNCTIONS
========================== */

let zoom = 1;

function zoomIn(){
    zoom += 0.1;
    document.getElementById("campusMap")
    .style.transform =
    `scale(${zoom})`;
}

function zoomOut(){
    zoom -= 0.1;
    document.getElementById("campusMap")
    .style.transform =
    `scale(${zoom})`;
}

/* ==========================
   ACCESSIBILITY
========================== */

let currentFontSize = 16;

function increaseText(){

    currentFontSize += 2;

    document.body.style.fontSize =
    currentFontSize + "px";

}

function decreaseText(){

    currentFontSize -= 2;

    if(currentFontSize < 12){

        currentFontSize = 12;

    }

    document.body.style.fontSize =
    currentFontSize + "px";

}


/* ==========================
   HIGH CONTRAST MODE
========================== */

function toggleContrast(){

    document.body.classList.toggle(
    "contrast"
    );

}


/* ==========================
   VOICE GUIDE
========================== */

function voiceGuide(){

    let speech =
    new SpeechSynthesisUtterance(

    "Welcome to the Campus Navigation Kiosk. Use the search bar to find rooms, offices, buildings, and facilities."

    );

    speech.rate = 1;

    speech.volume = 1;

    speech.pitch = 1;

    window.speechSynthesis.speak(
    speech
    );

}


/* ==========================
   IDLE MODE
========================== */

let idleTime = 0;

function resetIdleTimer(){

    idleTime = 0;

}

document.onclick =
resetIdleTimer;

document.onmousemove =
resetIdleTimer;

document.onkeypress =
resetIdleTimer;

setInterval(function(){

    idleTime++;

    if(idleTime >= 120){

        window.location.href =
        "index.html";

    }

},1000);


/* ==========================
   LOW BATTERY WARNING
   (Simulation)
========================== */

function batteryWarning(){

    console.log(
    "Battery monitoring active."
    );

}

batteryWarning();


/* ==========================
   ACCESSIBILITY MENU
========================== */

function openAccessibility(){

    alert(

    "Accessibility Features:\n\n" +
    "A+ Increase Text\n" +
    "A- Decrease Text\n" +
    "Voice Guide\n" +
    "High Contrast Mode"

    );

}


/* ==========================
   HELP PAGE GUIDE
========================== */

function usageGuide(){

    alert(

    "1. Search for a room.\n" +
    "2. Select a building.\n" +
    "3. View map overview.\n" +
    "4. Navigate to destination."

    );

}


/* ==========================
   STARTUP MESSAGE
========================== */

window.onload = function(){

    console.log(
    "Campus Navigation Kiosk Ready"
    );



};



