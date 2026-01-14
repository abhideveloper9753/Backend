const express = require('express');
const router = express.Router();
const Menuitem = require('../models/menu');
router.get("/", async function (req, res) {
  try {
    const menus = await Menuitem.find(); // ✅ Capital M
    console.log("Menu data fetched successfully");
    res.status(200).json(menus);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});
router.post("/", function (req, res) {
  const menuData = req.body;

  const newMenu = new Menuitem(menuData); // ✅ Capital M

  newMenu.save()
    .then(() => {
      res.status(201).send("Menu created successfully");
    })
    .catch((err) => {
      res.status(400).send("Error creating menu: " + err.message);
    });
});

router.get('/:menutype', async function (req, res) {
    try {
        const menutype = req.params.menutype;
        if(menutype == 'Sweet' || menutype == 'Spicy' || menutype == 'Sour' || menutype == 'Bitter' || menutype == 'Salty' || menutype == 'Umami'){
        const menus = await Menuitem.find({ taste: menutype });
        console.log('data fetched successfully');
        res.status(200).json(menus);
        } else {
            res.status(400).json({ error: 'Invalid menu taste type' });
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;