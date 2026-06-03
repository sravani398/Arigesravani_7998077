console.log("Community Event Portal Loaded");

function validatePhone() {
    let phone = document.getElementById("phone").value;
    if (phone.length !== 10 || isNaN(phone)) {
        alert("Enter a valid 10-digit phone number");
    }
}

function showFee() {
    let eventType = document.getElementById("eventType").value;
    let feeText = "";

    if (eventType === "Music") {
        feeText = "Music Event Fee: ₹100";
    }
    else if (eventType === "Sports") {
        feeText = "Sports Event Fee: ₹150";
    }
    else if (eventType === "Art") {
        feeText = "Art Event Fee: ₹200";
    }

    document.getElementById("feeDisplay").innerHTML = feeText;
    localStorage.setItem("preferredEvent", eventType);
}

window.onload = function () {
    let savedEvent = localStorage.getItem("preferredEvent");
    if (savedEvent) {
        document.getElementById("eventType").value = savedEvent;
        showFee();
    }
};

function showConfirmation() {
    document.getElementById("outputMessage").innerHTML = "Registration submitted successfully!";
}

function enlargeImage(image) {
    if (image.style.transform === "scale(1.5)") {
        image.style.transform = "scale(1)";
    }
    else {
        image.style.transform = "scale(1.5)";
    }
}

function countCharacters() {
    let feedbackText = document.getElementById("feedback").value;
    document.getElementById("charCount").innerHTML = "Characters: " + feedbackText.length;
}

function videoReady() {
    document.getElementById("videoMessage").innerHTML = "Video ready to play";
}

function confirmExit() {
    return "You have unsaved changes. Are you sure?";
}

function findLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function (position) {
                document.getElementById("locationResult").innerHTML =
                    "Latitude: " + position.coords.latitude +
                    "<br>Longitude: " + position.coords.longitude;
            },
            function (error) {
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        alert("Permission denied");
                        break;
                    case error.TIMEOUT:
                        alert("Location request timed out");
                        break;
                    default:
                        alert("Location error occurred");
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 0
            }
        );
    }
    else {
        alert("Geolocation not supported");
    }
}

function clearPreferences() {
    localStorage.clear();
    sessionStorage.clear();
    alert("Preferences cleared successfully");
}

// --- NEW CODE ADDED BELOW TO SAFELY CONTROL AND PLAY THE VIDEO ---
function playVideo() {
    let myVideo = document.getElementById("myVideo");
    
    if (myVideo) {
        // Browsers require videos to be muted to play automatically via code
        myVideo.muted = true; 
        
        myVideo.play()
            .then(() => {
                console.log("Video started playing successfully.");
            })
            .catch((error) => {
                console.error("Video failed to play: ", error);
            });
    } else {
        console.error("Error: Could not find an HTML video element with id='myVideo'");
    }
}