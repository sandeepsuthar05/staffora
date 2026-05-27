const app = require("./src/app");

const initDatabase = require("./src/config/initDb");

const open = (...args) =>
  import("open").then((module) => module.default(...args));

const PORT = process.env.PORT || 5000;

initDatabase();

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);

  await open("http://localhost:5000/api-docs");
});
