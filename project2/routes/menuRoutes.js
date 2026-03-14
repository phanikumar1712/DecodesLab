const express = require("express");
const router = express.Router();

const menu = require("../data/menu");

router.get("/", (req, res) => {
res.json(menu);
});

router.get("/:id", (req, res) => {

const item = menu.find(m => m.id == req.params.id);

if(!item){
return res.status(404).json({message:"Item not found"});
}

res.json(item);

});

module.exports = router;