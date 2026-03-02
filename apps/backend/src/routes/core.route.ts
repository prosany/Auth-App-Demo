import { Router } from "express";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "@/configs/swagger";
import generalRoutes from "@/routes/general.route";
import usersRoutes from "@/routes/users.route";

const router = Router();

// Swagger route
router.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// General routes
router.use("/", generalRoutes);

// Users routes
router.use("/user", usersRoutes);

export default router;
