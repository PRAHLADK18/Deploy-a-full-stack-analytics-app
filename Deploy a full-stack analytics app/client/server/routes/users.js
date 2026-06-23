const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req,res)=>{

    db.query(
        "SELECT * FROM users",
        (err,result)=>{
            if(err) throw err;
            res.json(result);
        }
    );
});

router.post("/", (req,res)=>{

    const {name,email} = req.body;

    db.query(
        "INSERT INTO users(name,email) VALUES (?,?)",
        [name,email],
        (err,result)=>{
            if(err) throw err;
            res.json({
                message:"User Added"
            });
        }
    );
});

router.put("/:id",(req,res)=>{

    const {name,email} = req.body;

    db.query(
        "UPDATE users SET name=?,email=? WHERE id=?",
        [name,email,req.params.id],
        (err,result)=>{
            if(err) throw err;
            res.json({
                message:"User Updated"
            });
        }
    );
});

router.delete("/:id",(req,res)=>{

    db.query(
        "DELETE FROM users WHERE id=?",
        [req.params.id],
        (err,result)=>{
            if(err) throw err;
            res.json({
                message:"User Deleted"
            });
        }
    );
});

module.exports = router;