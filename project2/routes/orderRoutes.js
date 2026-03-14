const express = require("express");
const router = express.Router();

let orders = require("../data/orders");

router.get("/", (req,res)=>{
res.json(orders);
});


router.post("/", (req,res)=>{

const {name,item} = req.body;

if(!name || !item){
return res.status(400).json({
message:"Name and item required"
});
}

const newOrder = {
id: orders.length + 1,
name,
item
};

orders.push(newOrder);

res.status(201).json({
message:"Order placed successfully",
order:newOrder
});

});


router.delete("/:id",(req,res)=>{

const id = parseInt(req.params.id);

orders = orders.filter(order => order.id !== id);

res.json({
message:"Order deleted"
});

});

module.exports = router;