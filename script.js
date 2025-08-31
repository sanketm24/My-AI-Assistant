let btn = document.querySelector("#btn");
let content = document.querySelector("#content");

function speak(text) {
  let text_speak = new SpeechSynthesisUtterance(text);
  text_speak.rate = 1;
  text_speak.pitch = 1;
  text_speak.volume = 1;
  text_speak.lang = "en-GB"; // fixed language code
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(text_speak);
}

// Greeting function
function wishMe() {
  let day = new Date();
  let hours = day.getHours();

  if (hours >= 0 && hours < 12) {
    speak("Good Morning Sir, how can I help you?");
  } else if (hours >= 12 && hours < 16) {
    speak("Good Afternoon Sir, how can I help you?");
  } else {
    speak("Good Evening Sir, how can I help you?");
  }
}

// On page load greet
window.addEventListener("load", () => {
  wishMe();
});

// Speech Recognition setup
let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.interimResults = false;
recognition.lang = "en-US";

recognition.onresult = (event) => {
  let currentIndex = event.resultIndex;
  let transcript = event.results[currentIndex][0].transcript.trim();
  content.innerText = transcript;
  takeCommand(transcript.toLowerCase());
};

btn.addEventListener("click", () => {
  recognition.start();
});

// Command Handler
function takeCommand(message) {
  if (message.includes("hello") || message.includes("hi")) {
    speak("Hello Sir, what can I do for you?");
  } 
  else if (message.includes("who created you") || message.includes("who made you")) {
    speak("I was created by Sanket Mahajan.");
  } 
  else if (message.includes("what is your name") || message.includes("who are you")) {
    speak("My name is Nova, your personal voice assistant.");
  } 
  else if (message.includes("open youtube")) {
    speak("Opening YouTube.");
    window.open("https://www.youtube.com", "_blank");
  } 
  else if (message.includes("open google")) {
    speak("Opening Google.");
    window.open("https://www.google.com", "_blank");
  } 
  else if (message.includes("time")) {
    let now = new Date();
    let time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    speak("The time is " + time);
  }
  else if (message.includes("date")) {
    let today = new Date();
    let date = today.toDateString();
    speak("Today is " + date);
  }
  else if (message.includes("thank you")) {
    speak("You're welcome, Sir!");
  }
  else {
    speak("Sorry Sir, I didn't understand. Can you please repeat?");
 }
}