import { connectDB } from "../config/db.js";
import { createManyPeople } from "../controllers/personController.js";

const seedPeople = [
  { name: "Alice", age: 30, favoriteFoods: ["Pizza", "Salad"] },
  { name: "Bob", age: 25, favoriteFoods: ["Burger", "Fries", "Burrito"] },
  { name: "Mary", age: 22, favoriteFoods: ["Pasta", "Burrito"] },
];

const seed = async () => {
  await connectDB();
  try {
    const result = await createManyPeople(seedPeople);
    console.log("Seeded people:", result);
  } catch (err) {
    console.error(err);
  }
  process.exit();
};

seed();
