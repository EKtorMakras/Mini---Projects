import { URL } from "./data.js";

export async function getUser() {
  const response = await fetch(URL);
  const data = await response.json();

  const person = data.results[0];

  const { phone, email } = person;
  const { large: image } = person.picture;
  const { password } = person.login;
  const { first: firstName, last: lastName } = person.name;
  const { age } = person.dob;
  const {
    street: { number: streetNumber, name: streetName },
  } = person.location;

  return {
    phone,
    email,
    image,
    password,
    age,
    name: `${firstName} ${lastName}`,
    street: `${streetNumber} ${streetName}`,
  };
}
