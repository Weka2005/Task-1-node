const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let people = [];


function addPeople(count = 0) {
  if (count === 10) {
    console.log("\n✅ All 10 people added successfully!\n");
    showMenu();
    return;
  }

  console.log(`\nEnter data for person ${count + 1}`);

  rl.question("ID: ", (id) => {
    rl.question("First Name: ", (firstName) => {
      rl.question("Last Name: ", (lastName) => {
        rl.question("Age: ", (age) => {
          rl.question("City: ", (city) => {
            people.push({
              id: id,
              firstName: firstName,
              lastName: lastName,
              age: age,
              city: city,
            });

            addPeople(count + 1);
          });
        });
      });
    });
  });
}


function showMenu() {
  console.log("\n========= MENU =========");
  console.log("1- View all people");
  console.log("2- View specific person (by ID)");
  console.log("3- Delete all people");
  console.log("4- Delete specific person (by ID)");
  console.log("5- View full name and city");
  console.log("6- Exit");
  console.log("========================");

  rl.question("Choose an option: ", (choice) => {
    switch (choice) {
      case "1":
        console.log("\nAll People:");
        console.log(people);
        showMenu();
        break;

      case "2":
        rl.question("Enter ID: ", (id) => {
          const person = people.find((p) => p.id === id);
          if (person) {
            console.log(person);
          } else {
            console.log("Person not found ❌");
          }
          showMenu();
        });
        break;

      case "3":
        people = [];
        console.log("All people deleted ✅");
        showMenu();
        break;

      case "4":
        rl.question("Enter ID to delete: ", (id) => {
          people = people.filter((p) => p.id !== id);
          console.log("Person deleted (if existed) ✅");
          showMenu();
        });
        break;

      case "5":
        console.log("\nFull Name & City:");
        people.forEach((p) => {
          console.log(
            `Full Name: ${p.firstName} ${p.lastName} | City: ${p.city}`
          );
        });
        showMenu();
        break;

      case "6":
        console.log("Goodbye 👋");
        rl.close();
        break;

      default:
        console.log("Invalid choice ❌");
        showMenu();
    }
  });
}


addPeople();
