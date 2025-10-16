// example route

import { Router } from "express";
import { validate } from "../../middlewares/validate";
import { CreateUserDTO, CreateUserSchema } from "../../schemas/example/create-user.schema";

const router = Router();

router.post(
  "/",
  ...validate<CreateUserDTO>(CreateUserSchema, (req, res) => {
    res.json(req.parsed);
  })
);

export default router