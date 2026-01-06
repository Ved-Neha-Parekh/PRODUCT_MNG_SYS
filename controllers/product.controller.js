import Product from "../models/product.model.js";

export const getAddProduct = (req, res) => {
  res.render("pages/add", {
    user: req.user,
    path: "/products/add",
  });
};

export const postAddProduct = async (req, res) => {
  try {
    const { name, sku, price, discount, stock, category, description } =
      req.body;

    let imgFilename = "default.jpg";

    if (req.file) {
      imgFilename = req.file.filename;
    } else {
      console.log("Image not uploaded, using default.");
    }

    if (!name || !sku || !price || !stock) {
      req.flash(
        "error_msg",
        "Please fill all required fields (Name, SKU, Price, Stock)"
      );
      return res.redirect("/products/add");
    }

    const newProduct = new Product({
      name,
      sku,
      price,
      discount,
      stock,
      category,
      description,
      image: imgFilename,
    });

    await newProduct.save();

    req.flash("success_msg", "Product Added Successfully!");
    res.redirect("/");
  } catch (err) {
    console.error(err);
    req.flash("error_msg", "Error: " + err.message);
    res.redirect("/products/add");
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await Product.findByIdAndDelete(id);

    req.flash("success_msg", "Product Deleted Successfully");
    res.redirect("/");
  } catch (error) {
    console.error(err);
    req.flash("error_msg", "Error deleting product");
    res.redirect("/");
  }
};

export const getEditProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    res.render("pages/edit", {
      product,
      user: req.user,
    });
  } catch (error) {
    console.error(err);
    res.redirect("/");
  }
};

export const postEditProduct = async (req, res) => {
  try {
    const { name, sku, price, stock, category, description } = req.body;
    const { id } = req.params;

    await Product.findByIdAndUpdate(id,{
      name,
      sku,
      price,
      stock,
      category,
      description,
    });

    req.flash("success_msg", "Product Updated Successfully");
    res.redirect("/");
  } catch (error) {
    console.log(error);
    req.flash("error_msg", "Error updating product");
    res.redirect("/");
  }
};
