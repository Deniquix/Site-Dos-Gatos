const express = require("express");

const router = express.Router();

const controller = require("../controllers/gatoController");

const upload = require("../middleware/upload");

router.get("/",controller.listar);

router.post("/",upload.single("imagem"),controller.criar);

router.delete("/:id",controller.excluir);

module.exports = router;