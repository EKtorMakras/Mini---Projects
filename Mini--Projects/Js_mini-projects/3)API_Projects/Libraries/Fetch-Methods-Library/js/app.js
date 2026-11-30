const http = new EasyHttp();

// GET
// const users = http.get('https://api.github.com/users')

// users.then(data => console.log(data))
//   .catch(err => console.log(err));

// POST
const data = {
  name: "John Doe",
  username: "JohnDoe",
  email: "johndoe@gmail.com",
};

http
  .post("https://jsonplaceholder.typicode.com/users", data)
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

// PUT
// http.put('https://jsonplaceholder.typicode.com/users/2', data)
//   .then(data => console.log(data))
//   .catch(err => console.log(err));

// DELETE
http
  .delete("https://jsonplaceholder.typicode.com/users/2")
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
