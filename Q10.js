let status = "delivered";

switch (status) {
    case "pending":
        console.log("Order is Pending");
        break;

    case "confirmed":
        console.log("Order is Confirmed");
        break;

    case "shipped":
        console.log("Order is Shipped");
        break;

    case "delivered":
        console.log("Order is Delivered");
        break;

    case "cancelled":
        console.log("Order is Cancelled");
        break;

    default:
        console.log("Invalid Order Status");
}