const PASSWORD = "12-23-25"; // change this

const letterText = `HHappy Valentines, My Reppu. I want to start this off by thanking you for everything. Ever since you came into my life, I have never experienced a love so loud, yet so gentle, for the first time in my life, ever since I've met you, i stopped trying so hard to feel loved or try to be happy, it just comes naturally whenever I get to be with you. I have never experienced love that is so pure, so gentle, and so real. Loving you has made me feel so calm, secured and so peaceful, I have this unexplainable feeling of how thankful I am for you. I thank God for a million times as you came into my life. You're everything I wanted, you're everything I wished for, and I admire you so much, you're everything I asked for. 

I know we've been through alot, we've went through countless fights already, we've went through our ups and downs and all of those. I just want to let you know that I'm still learning how to love you right. Yes, I get it wrong, I make plenty of mistakes, I end up doing the same mistakes I've done, but trust me, I'm trying, I always am. Because I love you, I really do. I love learning about you, like a child loves to ask "why?" over and over again. I want to remind you that I will always love you no matter what, I'll forever understand you, I know you've been through a lot, but I'm proud that you're here, trying so hard. I love you so much, and I want to remind you how valuable you are, how important you are, how precious you are. My world is so much better, because you're in it. Baby this lowk getting a lil cringe, ion know how to type stuffs like you do😿😿 Happy Valentines, My Reppu! I LOVE YOU SO MUCH!! 😤`;

function checkPassword() {
  const input = document.getElementById("passInput").value;

  if (input === PASSWORD) {
    unlockLetter();
  } else {
    document.getElementById("error").innerText =
      "when did u i court u ba🙄";
    shake();
  }
}

function unlockLetter() {
  const letter = document.getElementById("letter");
  const card = document.getElementById("card");

  document.getElementById("error").innerText = "";

  letter.style.display = "block";
  letter.classList.add("fadeIn");

  typeEffect(letter, letterText);

  // remove password inputs
  setTimeout(() => {
    document.querySelector("input").style.display = "none";
    document.querySelector("button").style.display = "none";
  }, 500);
}

function typeEffect(element, text) {
  let i = 0;
  element.innerText = "";

  const timer = setInterval(() => {
    element.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(timer);
  }, 35);
}

function shake() {
  const card = document.getElementById("card");
  card.animate([
    { transform: "translateX(0)" },
    { transform: "translateX(-8px)" },
    { transform: "translateX(8px)" },
    { transform: "translateX(0)" }
  ], {
    duration: 300
  });
}