const fs = require("node:fs/promises");
const express = require("express");
const multer = require("multer");
const upload = multer({ dest: "uploads/" });

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.static(__dirname + "/uploads"));

app.post("/file", upload.single("file"), async (req, res, next) => {
  if (!req.file) {
    return res.status(400).send("Error, no file!");
  }
  const { originalname, path } = req.file;
  await fs.rename(path, `uploads/${originalname}`);

  res.redirect("/");
});

app.get("/", async (req, res) => {
  const index = await fs.readFile("views/index.html", "utf-8");
  const files = await fs.readdir("uploads");
  console.log(files)
  const indexWithFiles = index.replace(
    "<!-- FILES -->",
    files.map((f) => `<a href="/${f}">${f}</a>`).join("<br>")
  );
  res.send(indexWithFiles);
});

app.listen(5500, () => console.log("listening on 5500"));
