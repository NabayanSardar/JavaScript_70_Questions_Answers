function processOrder(callback) {
    console.log("Order Processing");

    callback();
}

function orderComplete() {
    console.log("Order Completed Successfully");
}

processOrder(orderComplete);