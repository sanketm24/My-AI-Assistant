let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

console.log("Script is running");

//  Speak function
function speak(text) {
  console.log("Speaking: ", text);
  let text_speak = new SpeechSynthesisUtterance(text);
  text_speak.rate = 1;
  text_speak.pitch = 1;
  text_speak.volume = 1;
  text_speak.lang = "en-US"; //  Use en-US for wider support
  window.speechSynthesis.speak(text_speak);
}

// Greet on page load
function wishMe() {
  let day = new Date();
  let hours = day.getHours();
  if (hours >= 0 && hours < 12) {
    speak("Good Morning Sir");
  } else if (hours >= 12 && hours < 16) {
    speak("Good Afternoon Sir");
  } else {
    speak("Good Evening Sir");
  }
}

window.addEventListener("load", () => {
  wishMe();
});

//  Speech Recognition setup
let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  alert("Your browser does not support Speech Recognition API. Please use Chrome or Edge.");
} else {
  let recognition = new SpeechRecognition();
  recognition.continuous = false; //  Only recognize one sentence at a time
  recognition.lang = "en-US";     //  Set language
  recognition.interimResults = false;

  recognition.onresult = (event) => {
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript;
    console.log("Recognized speech: ", transcript);
    content.innerText = transcript;
    takeCommand(transcript);
  };

  btn.addEventListener("click", () => {
    console.log("Mic button clicked");
    recognition.start();
    btn.style.display = "none";
    console.log("Recognition started");
    voice.style.display = "block";
  });

  function takeCommand(message) {
    btn.style.display = "flex";
    voice.style.display = "none";
    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hey")) {
      speak("Hello sir, what can I help you?");
    } else if (message.includes("who are you")) {
      speak("I am Virtual Assistant, Created by Sanket Sir");
    } else if (message.includes("open youtube")) {
      speak("Opening youtube...");
      window.open("https://www.youtube.com/", "_blank");
    } 
    
    else if (message.includes("open google")) {
      speak("Opening google...");
      window.open("https://www.google.com/", "_blank");
    } else if (message.includes("open instagram")) {
      speak("Opening instagram...");
      window.open("https://www.instagram.com/", "_blank");
    } else if (message.includes("open facebook")) {
      speak("Opening facebook...");
      window.open("https://www.facebook.com/", "_blank");
    } else {
      speak("Sorry, I did not understand that.");
    }
  }
}