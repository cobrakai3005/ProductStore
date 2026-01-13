import express from "express";
import cors from "cors";
import { ENV } from "./config/env";
import { clerkMiddleware } from "@clerk/express";

const app = express();

app.use(
  cors({
    origin: ENV.FRONTEND_URL,
  })
);
app.use(clerkMiddleware()); //auth object will be attach  to the req
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  const {} = req.body;
  res.json({
    message:
      "Welcome to Product API Powered by PostgresSQL, Drizzle ORM , CLerk Auth",
    endpoints: {
      users: "/api/users",
      products: "/api/products",
      comments: "/api/comments",
    },
  });
});
app.listen(ENV.PORT, () => {
  console.log(`Server is running on port 3000`);
});
