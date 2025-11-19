import { Person } from "../models/person.js";

export const createPerson = async (data) => await new Person(data).save();
export const createManyPeople = async (arrayOfPeople) =>
  await Person.create(arrayOfPeople);
export const findPeopleByName = async (name) => await Person.find({ name });
export const findOneByFood = async (food) =>
  await Person.findOne({ favoriteFoods: food });
export const findPersonById = async (id) => await Person.findById(id);
export const addFavoriteFood = async (id, food) => {
  const person = await Person.findById(id);
  person.favoriteFoods.push(food);
  return await person.save();
};
export const updateAgeByName = async (name, age) =>
  await Person.findOneAndUpdate({ name }, { age }, { new: true });
export const deleteById = async (id) => await Person.findByIdAndDelete(id);
export const deleteManyByName = async (name) =>
  await Person.deleteMany({ name });
export const searchBurritoLovers = async () =>
  await Person.find({ favoriteFoods: "Burrito" })
    .sort({ name: 1 })
    .limit(2)
    .select("-age")
    .exec();
