const { Router } = require("express");
const upload = require("../middlewares/upload.middleware"); 

const {
  getAllAuthors,
  addAuthor,
  getOneAuthor,
  updateAuthor,
  deleteAuthor,
} = require("../controllers/author.ctr.js");

const router = Router();

router.get("/", getAllAuthors);
router.get("/:id", getOneAuthor);
router.post("/", upload.single("avatar"), addAuthor); 
router.put("/:id", upload.single("avatar"), updateAuthor); 
router.delete("/:id", deleteAuthor);

module.exports = router;
