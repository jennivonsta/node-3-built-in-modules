/* -------------------------
💎 Birthstone Finder
----------------------------
We will refactor the Birthstone Finder app to read birthstone data from a separate JSON file.
------------------------- */

// -----------------------------
// 💎 Birthstone Data Object
// -----------------------------
const birthstones = {
    January: "Garnet",
    February: "Amethyst",
    March: "Aquamarine",
    April: "Diamond",
    May: "Emerald",
    June: "Pearl",
    July: "Garnet",
    August: "Peridot",
    September: "Sapphire",
    October: "Opal",
    November: "Topaz",
    December: "Turquoise"
  };
  
  // -----------------------------
  // 📥 Get user input from CLI
  // -----------------------------
  
  // process.argv[2] is the first argument after the file name
  const month = process.argv[2];
  
  // -----------------------------
  // ✅ Input Validation
  // -----------------------------
  
  // Check if the month exists in the birthstones object
  if (birthstones[month]) {
    console.log(`The birthstone for ${month} is ${birthstones[month]}.`);
  } else {
    console.log("Invalid month. Please enter a valid month.");
  }