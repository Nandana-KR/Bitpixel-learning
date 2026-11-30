
console.log("--Hoisting---");

//getName();
//console.log(x);
//console.log(getName);
//var x = 7
//function getName() {
//  console.log("Javascript");
//}
//console.log("------");
//getName();
//console.log(x);
//console.log(getName);


console.log("--function:Hoisting---");
//var x = 1;
//a();
//b();
//console.log(x);

//function a() {
//  var x = 10;
//  console.log(x);
//}
//function b() {
//  var x = 10;
//  console.log(x);
//}


console.log("--Lexical Environment & scope chain---");
//function a() {
//  var b = 10;
//  c();
//  function c() {
//    console.log(b)

//  }
//}
//a();

//console.log("--TDZ---");
//let a = 10;
//console.log(a);
//var b = 100;
//console.log(b);

console.log("--block scope & shadowing--");

//var a = 1;
//{
//  let a = 10;
//  console.log(a, "inside block");
//}
//console.log(a, "outside block");


console.log("--illegal shadowing--");
//let z = 1;
//{
//  var z = 10;
//  console.log(z, "inside block");
//}
//console.log(z, "outside block");

console.log("--shadowing in function scope--");
//let i = 1;
//function x() {
//  var i = 10;
//  console.log(i, "inside function");
//}
//console.log(x(), "outside function");



console.log("--closure--");
//function a() {
//  var x = 10;
//  function b() {
//    console.log(x);

//  }
//  return b;
//}
//console.log("-----------");
//var z = a();
//console.log(z);
//z();


console.log("-- counter closure--");


//function counter() {
//  let count = 0;
//  function increment() {
//    count = count + 1;
//    return count;

//  }
//  return increment;
//}

//const count1 = counter();
//const count2 = counter();
//console.log(count1());
//console.log(count2());
//console.log(count1());
//console.log(count2());
//console.log(count1());


console.log("-- counter with increment, decrement, reset --");

//function Counter() {
//  let count = 0;
//  function increment() {
//    count += 1;
//    return count;
//  }
//  function decrement() {
//    count -= 1;
//    return count;
//  }

//  function reset() {
//    count = 0;
//    return count;
//  }

//  return {
//    add: increment,
//    minus: decrement,
//    reset: reset
//  };
//}

//const operation = Counter();
//console.log(operation.add());
//console.log(operation.add());
//console.log(operation.add());
//console.log(operation.minus());
//console.log(operation.reset());
//console.log(operation.add());


console.log("-- example2:closure--");

//function bankAccount() {
//  let balance = 1000;
//  function deposit(amount) {
//    balance += amount;
//    return balance;
//  }
//  function withdraw(amount) {

//    balance -= amount
//    return {
//      remainingBalance: balance,
//      amountWithdraw: amount
//    };
//  }
//  function getBalance() {
//    return balance;
//  }
//  return {
//    deposit,
//    withdraw,
//    getBalance
//  };
//}
//const result = bankAccount();
//console.log(result.deposit(1000));
//console.log(result.withdraw(500));
//console.log(result.getBalance());

console.log("-- Asyncronus callback--");


//setTimeout(function () {
//  console.log("timer");
//}, 5000);
//function x(y) {
//  console.log("x")
//  y();
//}
//x(function y() {
//  console.log("y")

//})
console.log("-- Asyncronus callback--");
//function attachEventListener() {
//  let count = 0;
//  document.getElementById("clickMe").addEventListener("click", function xyz() {
//    console.log("button clicked", ++count);
//  });
//}
//attachEventListener();

//function setIntervalListener() {
//  const countElement = document.getElementById("countdown");
//  let count = Number(countElement.textContent);
//  let intervalId = null;
//  function Start() {

//    document.getElementById("start").addEventListener("click", function () {
//      if (intervalId !== null) return;
//      intervalId = setInterval(() => {
//        if (count > 0) {
//          count--

//        } else {
//          count = 10
//        }
//        countElement.textContent = count;
//      }, 1000);
//      console.log("Interval ID:", intervalId);
//    });

//  }
//  function Stop() {
//    document.getElementById("stop").addEventListener("click", function () {
//      countElement.textContent = count;
//      clearInterval(intervalId);
//      intervalId = null;
//    })

//  }
//  function Reset() {
//    document.getElementById("reset").addEventListener("click", function () {
//      count = 0;
//      countElement.textContent = count;

//      clearInterval(intervalId);
//      intervalId = null;
//    });
//  }
//  Start();
//  Stop();
//  Reset();
//}
//setIntervalListener();


console.log("-- callback example 2--");

//function displayUser(user) {
//  console.log(user.name);
//}

//function getUser(id, callback) {
//  setTimeout(() => {
//    callback({ id: id, name: "Nandana" });
//  }, 1000);
//}

//getUser(1, displayUser);

console.log("-- callback example 2:modified--");
//function getUser(id, callback) {
//  setTimeout(() => {
//    callback({ id: id, name: "Nandana" });
//  }, 1000)
//}
//getUser(1, (user) => {
//  console.log(user.id);
//  console.log(user.name);
//});

console.log("-- Promise:Example1:task--");

//getUserPromise(1)
//  .then(function (user) {
//    console.log(user.name);
//  })
//  .catch(function (err) {
//    console.log("Error:", err);
//  });
function getUserPromise(id) {
  return new Promise(function (resolve, reject) {
    setTimeout(() => {
      if (id <= 0) {
        reject("invalid id")
      } else {
        resolve({ id: id, name: "Nandana" })
      }
    }, 5000);
  })
}

console.log("--Async/await Promise:Example1:task--");

async function showUser(id) {
  try {
    const user = await getUserPromise(id);
    console.log(user.name);
  } catch (err) {
    console.log("Error", err)
  }
}
showUser(1);
showUser(0);



console.log("-- Promise:Example2--");

const cart = ["shirt", "shoes", "socks"];

//CreateOrder(cart)
//  .then(function (orderId) {
//    console.log(orderId);
//    return ProceedToPayment(orderId);
//  })
//  .then(function (paymentInfo) {
//    console.log(paymentInfo);
//    return ShowOrderSummary(paymentInfo);
//  })
//  .then(function (summary) {
//    console.log(summary);
//    return updateWalletBalance(summary);
//  })
//  .then(function (walletBalance) {
//    console.log(walletBalance);
//  })
//  .catch(function (err) {
//    console.log(err.message);
//  });
function CreateOrder(cart) {

  const pr = new Promise(function (resolve, reject) {
    if (!ValidateCart(cart)) {
      const err = new Error("Cart is not valid");
      return reject(err);
    }
    const orderId = "1234";
    if (orderId) {
      setTimeout(function () {
        resolve(orderId);
      }, 5000)
    }
  });
  return pr;
}

function ProceedToPayment(orderId) {
  return new Promise(function (resolve, reject) {
    resolve("Payment Successful")
  });
}
function ShowOrderSummary(PaymentInfo) {
  return new Promise(function (resolve, reject) {
    resolve("Payment Details")

  });
}
function updateWalletBalance(summary) {
  return new Promise(function (resolve, reject) {
    resolve("wallet balance")
  });
}
function ValidateCart(cart) {
  return true;
}

console.log("-- Promise:Example2--");
async function placeOrder(cart) {
  try {
    const orderId = await CreateOrder(cart);
    console.log(orderId);

    const paymentInfo = await ProceedToPayment(orderId);
    console.log(paymentInfo);

    const summary = await ShowOrderSummary(paymentInfo);
    console.log(summary);

    const walletBalance = await updateWalletBalance(summary);
    console.log(walletBalance);
  } catch (err) {
    console.error(err);//shows error as red in console
    console.log(err.message);//prints error message
  } finally {
    console.log("order flow finished")
  }
}
placeOrder(cart);
console.log("-- Promise Methods--");
const p1 = new Promise((resolve, reject) => {
  setTimeout(() => resolve("p1 success"), 3000);
  //setTimeout(() => reject("p2 failed"), 3000);
});

const p2 = new Promise((resolve, reject) => {
  //setTimeout(() => resolve("p2 success"), 1000);
  setTimeout(() => reject("p2 failed"), 1000);
});

const p3 = new Promise((resolve, reject) => {
  //setTimeout(() => resolve("p3 success"), 2000);
  setTimeout(() => reject("p3 failed"), 2000);
});

//Promise.all([p1, p2, p3])
//Promise.allSettled([p1, p2, p3])
//Promise.race([p1, p2, p3])
Promise.any([p1, p2, p3])
  .then((res) => {
    console.log(res)
  })
  .catch((err) => {
    console.error(err)
  })