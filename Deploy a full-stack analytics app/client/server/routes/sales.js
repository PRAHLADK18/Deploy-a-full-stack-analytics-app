const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/",(req,res)=>{

    db.query(
        "SELECT * FROM sales",
        (err,result)=>{
            if(err) throw err;
            res.json(result);
        }
    );
});

router.post("/",(req,res)=>{

    const {
        product_name,
        amount
    } = req.body;

    db.query(
        "INSERT INTO sales(product_name,amount) VALUES (?,?)",
        [product_name,amount],
        (err,result)=>{
            if(err) throw err;
            res.json({
                message:"Sale Added"
            });
        }
    );
});

router.put("/:id",(req,res)=>{

    const {
        product_name,
        amount
    } = req.body;

    db.query(
        "UPDATE sales SET product_name=?,amount=? WHERE id=?",
        [
            product_name,
            amount,
            req.params.id
        ],
        (err,result)=>{
            if(err) throw err;
            res.json({
                message:"Sale Updated"
            });
        }
    );
});

router.delete("/:id",(req,res)=>{

    db.query(
        "DELETE FROM sales WHERE id=?",
        [req.params.id],
        (err,result)=>{
            if(err) throw err;
            res.json({
                message:"Sale Deleted"
            });
        }
    );
});

module.exports = router;