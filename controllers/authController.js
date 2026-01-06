import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import passport from "passport";

export const getRegister = (req,res)=>{
    return res.render("pages/register.ejs");
}

export const postRegister = async (req, res) => {
  const { name, email, password, confirm_password } = req.body;

  let errors = [];

  if (!name || !email || !password || !confirm_password) {
    errors.push({ msg: "Please enter all fields" });
  }

  if (password !== confirm_password) {
    errors.push({ msg: "Passwords do not match" });
  }

  if (password.length < 3) {
    errors.push({ msg: "Password must be at least 3 characters" });
  }

  if (errors.length > 0) {
    return res.render("pages/register", {
      errors,
      name,
      email,
      password,
      confirm_password,
    });
  } else {
    try {
      const user = await User.findOne({ email });

      if (user) {
        errors.push({ msg: "Email already exists" });
        return res.render("pages/register", {
          errors,
          name,
          email,
          password,
          confirm_password,
        });
      } else {
        const newUser = new User({
          name,
          email,
          password,
        });

        newUser.password = await bcrypt.hash(password, 10);

        newUser.isVerified = true;

        await newUser.save();

        req.flash("success_msg", "You are now registered and can log in");
        res.redirect("/auth/login");
      }
    } catch (error) {
      console.log("Register error:", error.message);
      return res.redirect("/auth/register");
    }
  }
};

export const getLogin = (req,res) => {
    return res.render("pages/login.ejs");
}

export const postLogin = (req,res,next) => {
  passport.authenticate("local",{
    successRedirect: "/",
    failureRedirect: "/auth/login",
    failureFlash:true,
  })(req,res,next);
}

export const logout = (req, res, next) => {
  req.logout((err) => {
    if (err) { return next(err); }
    req.flash('success_msg', 'You are logged out');
    res.redirect('/auth/login');
  });
};