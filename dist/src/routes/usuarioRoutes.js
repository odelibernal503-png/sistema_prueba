"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const usuarioController_1 = __importDefault(require("../controllers/usuarioController"));
const router = (0, express_1.Router)();
router.post("/", usuarioController_1.default.crear);
router.get("/", usuarioController_1.default.listar);
router.delete("/:id", usuarioController_1.default.eliminar);
exports.default = router;
//# sourceMappingURL=usuarioRoutes.js.map