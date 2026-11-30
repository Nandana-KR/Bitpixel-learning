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