import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { usersRoutes } from "./handlers/users_handler";
import { productsRoutes } from "./handlers/products_handler";
import { ordersRoutes } from "./handlers/orders_handler";

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

// Routes
usersRoutes(app);
productsRoutes(app);
ordersRoutes(app);

app.get("/", (_req, res) => {
  res.send("Online Store API");
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

export default app;
