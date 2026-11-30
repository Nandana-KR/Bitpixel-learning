console.log("-- Asyncronus callback--");
setTimeout(function () {
  console.log("timer");
}, 5000);
function x(y) {
  console.log("x")
  y();
} a
x(function y() {
  console.log("y")

})
console.log("-- Asyncronus callback--");
function attachEventListener() {
  let count = 0;
  document.getElementById("clickMe").addEventListener("click", function xyz() {
    console.log("button clicked", ++count);
  });
}
attachEventListener();

function setIntervalListener() {
  const countElement = document.getElementById("countdown");
  let count = Number(countElement.textContent);
  let intervalId = null;
  function Start() {

    document.getElementById("start").addEventListener("click", function () {
      if (intervalId !== null) return;
      intervalId = setInterval(() => {
        if (count > 0) {
          count--

        } else {
          count = 10
        }
        countElement.textContent = count;
      }, 1000);
      console.log("Interval ID:", intervalId);
    });

  }
  function Stop() {
    document.getElementById("stop").addEventListener("click", function () {
      countElement.textContent = count;
      clearInterval(intervalId);
      intervalId = null;
    })

  }
  function Reset() {
    document.getElementById("reset").addEventListener("click", function () {
      count = 0;
      countElement.textContent = count;

      clearInterval(intervalId);
      intervalId = null;
    });
  }
  Start();
  Stop();
  Reset();
}
setIntervalListener();


console.log("-- callback example 2--");

function displayUser(user) {
  console.log(user.name);
}
function getUser(id, callback) {
  setTimeout(() => {
    callback({ id: id, name: "Nandana" });
  }, 1000);
}
getUser(1, displayUser);


console.log("-- callback example 2:modified--");
function getUser(id, callback) {
  setTimeout(() => {
    callback({ id: id, name: "Nandana" });
  }, 1000)
}
getUser(1, (user) => {
  console.log(user.id);
  console.log(user.name);
});
