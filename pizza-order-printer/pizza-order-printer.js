/* -------------------------
🍕 Pizza Order Printer 
----------------------------
Make a Node.js app that prints pizza orders to the console.

Check the README.md file for instructions.
------------------------- */

// Import the fs/promises module to read files
const fs = require("fs/promises");

const command = process.argv[2];
const indexInput = process.argv[3];

async function runApp() {
  try {
    // Read the file
    const data = await fs.readFile("data.json", "utf-8");

    // Turn JSON into JavaScript array
    const orders = JSON.parse(data);

    // -------------------------
    // If user types: getAllOrders
    // -------------------------
    if (command === "getAllOrders") {
      orders.forEach(order => {
        console.log(order); // Just print the string
      });
      return;
    }

    // -------------------------
    // If user types: getOneOrder 2
    // -------------------------
    if (command === "getOneOrder") {
      const index = Number(indexInput);

      if (
        Number.isNaN(index) ||
        index < 0 ||
        index >= orders.length
      ) {
        console.log("Order not found. Please enter a valid order number.");
        return;
      }

      console.log(orders[index]); // Just print the string
      return;
    }

    console.log("Invalid command. Use getAllOrders or getOneOrder <number>.");

  } catch (error) {
    console.log("Error reading the file.");
    console.log(error.message);
  }
}

runApp();