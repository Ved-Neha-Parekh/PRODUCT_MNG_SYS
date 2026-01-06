import express from "express";
import dotenv from "./configs/dotenv.js";
import db from "./configs/db.js";
import passport from "passport";
import session from "express-session";
import flash from "connect-flash";
import passportConfig from "./configs/passport.js";
import authRouters from "./routes/authRoute.js"
import { ensureAuthenticated } from "./configs/auth.js";
import productRoutes from "./routes/product.route.js";
import { getDashboard } from "./controllers/dashboard.controller.js";

const app = express();

const port = dotenv.PORT || 8081;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(
  session({
    secret: dotenv.SECRET_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  })
);

passportConfig(passport);

app.use(passport.initialize());
app.use(passport.session());

app.use(flash());

app.use((req, res, next) => {
  res.locals.success_msg = req.flash("success_msg");
  res.locals.error_msg = req.flash("error_msg");
  res.locals.error = req.flash("error");
  next();
});

app.use("/auth", authRouters);
app.use("/products",productRoutes);

app.get("/",ensureAuthenticated,getDashboard);

db()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server start on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.log("Error in server:", err.message);
  });
