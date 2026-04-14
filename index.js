document.addEventListener("DOMContentLoaded", function () {

  //  GREETING
  function greetUser() {
    const hour = new Date().getHours();
    const greetingText = document.getElementById("greeting");

    if (!greetingText) return;

    if (hour < 12) {
      greetingText.textContent = "Good Morning";
    } else if (hour < 18) {
      greetingText.textContent = "Good Afternoon";
    } else {
      greetingText.textContent = "Good Evening";
    }
  }

  greetUser();


  //  POP MESSAGE 
  function showPop(message) {
    const popBox = document.getElementById("pop");
    if (!popBox) return;

    popBox.textContent = message;
    popBox.style.display = "flex";

    setTimeout(function () {
      popBox.style.display = "none";
    }, 2000);
  }


  // FORM VALIDATION (FIXED) 
  const form = document.querySelector("#form form");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("text").value.trim();

      // EMPTY CHECK
      if (name === "" || email === "" || message === "") {
        showPop("Please fill all fields");
        return;
      }

      // BETTER EMAIL CHECK
      if (!email.includes("@") || !email.includes(".")) {
        showPop("Please enter a valid email (example: test@gmail.com)");
        return;
      }

      // MESSAGE LENGTH CHECK
      if (message.length < 10) {
        showPop("Message must be at least 10 characters");
        return;
      }

      showPop("Form submitted successfully!");
      form.reset();
    });
  }


  // COFFEE LIST 
  let coffeeList = [
    "Espresso",
    "Doppio",
    "Ristretto",
    "Americano",
    "Cappuccino"
  ];

  function showCoffee(list) {
    const ul = document.getElementById("list");
    if (!ul) return;

    ul.innerHTML = "";

    for (let i = 0; i < list.length; i++) {
      let li = document.createElement("li");
      li.textContent = list[i];
      ul.appendChild(li);
    }
  }

  showCoffee(coffeeList);


  // FILTER 
  window.filterCoffee = function () {
    const search = document.getElementById("coffeeSearch").value.toLowerCase();

    let filtered = [];

    for (let i = 0; i < coffeeList.length; i++) {
      if (coffeeList[i].toLowerCase().includes(search)) {
        filtered.push(coffeeList[i]);
      }
    }

    showCoffee(filtered);
  };


  //  CALCULATOR (FIXED) 
  const calcForm = document.querySelectorAll("form")[1]; // second form (calculator)

  if (calcForm) {
    calcForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const num1 = document.getElementById("num1").value;
      const num2 = document.getElementById("num2").value;

      if (num1 === "" || num2 === "") {
        showPop("Enter both numbers");
        return;
      }

      const result = Number(num1) + Number(num2);

      document.getElementById("show").textContent = result;
    });
  }


  //  DARK MODE 
  window.changeTheme = function () {
    const body = document.body;
    const button = document.getElementById("toggle");

    body.classList.toggle("light-mode");

    if (body.classList.contains("light-mode")) {
      button.textContent = "Light";
    } else {
      button.textContent = "Dark";
    }
  };


  //  QUIZ 
  const quiz = [
    {
      question: "Which coffee is the strongest?",
      answers: ["Latte", "Espresso", "Cappuccino", "Mocha"],
      correct: 1
    },
    {
      question: "Which coffee has milk foam?",
      answers: ["Americano", "Espresso", "Cappuccino", "Black"],
      correct: 2
    },
    {
      question: "Which coffee is diluted with water?",
      answers: ["Ristretto", "Americano", "Doppio", "Flat White"],
      correct: 1
    }
  ];

  let current = 0;
  let answered = false;

  const questionBox = document.getElementById("question");
  const buttons = document.querySelectorAll(".answer");
  const resultBox = document.getElementById("result");
  const nextButton = document.getElementById("next");

  function loadQuestion() {
    if (!questionBox) return;

    let q = quiz[current];

    questionBox.textContent = q.question;
    resultBox.textContent = "";
    answered = false;

    for (let i = 0; i < buttons.length; i++) {
      buttons[i].textContent = q.answers[i];
      buttons[i].disabled = false;
      buttons[i].style.backgroundColor = "";
    }
  }

  buttons.forEach((btn, i) => {
    btn.addEventListener("click", function () {

      if (answered) return;

      answered = true;

      let correct = quiz[current].correct;

      if (i === correct) {
        resultBox.textContent = "Correct!";
        btn.style.backgroundColor = "green";
      } else {
        resultBox.textContent = "Wrong!";
        btn.style.backgroundColor = "red";
        buttons[correct].style.backgroundColor = "green";
      }

      buttons.forEach(b => b.disabled = true);
    });
  });

  if (nextButton) {
    nextButton.addEventListener("click", function () {
      current++;

      if (current < quiz.length) {
        loadQuestion();
      } else {
        questionBox.textContent = " Quiz Finished!";
        document.getElementById("answers").style.display = "none";
        nextButton.style.display = "none";
        resultBox.textContent = "";
      }
    });
  }

  loadQuestion();


  // ODD / EVEN 
  window.checkOddEven = function () {
    const input = document.getElementById("oddInput");
    const output = document.getElementById("outputOddEven");

    const number = Number(input.value);

    if (input.value === "") {
      output.textContent = "Please enter a number";
      return;
    }

    if (number % 2 === 0) {
      output.textContent = number + " is Even";
    } else {
      output.textContent = number + " is Odd";
    }
  };

});