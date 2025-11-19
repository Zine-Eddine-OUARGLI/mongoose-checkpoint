import { connectDB } from "./config/db.js";
import {
  createPerson,
  findPeopleByName,
  findOneByFood,
  addFavoriteFood,
  updateAgeByName,
  deleteById,
  deleteManyByName,
  searchBurritoLovers,
} from "./controllers/personController.js";

const run = async () => {
  await connectDB();

  const person = await createPerson({
    name: "Hyderabadi Biryani",
    age: 25,
    favoriteFoods: ["Biryani", "Chicken", "Paneer"],
  });
  console.log("Created person:", person);

  const peopleNamedAlice = await findPeopleByName("Alice");
  console.log("People named Alice:", peopleNamedAlice);

  const burritoLover = await findOneByFood("Burrito");
  console.log("Burrito lover:", burritoLover);

  const updatedPerson = await addFavoriteFood(person._id, "Hamburger");
  console.log("Updated person with new food:", updatedPerson);

  const ageUpdated = await updateAgeByName("Bob", 20);
  console.log("Age updated:", ageUpdated);

  const deleted = await deleteById(person._id);
  console.log("Deleted person:", deleted);

  const deletedMarys = await deleteManyByName("Mary");
  console.log("Deleted Marys:", deletedMarys);

  const burritoSearch = await searchBurritoLovers();
  console.log("Chained query result:", burritoSearch);
};

run();
