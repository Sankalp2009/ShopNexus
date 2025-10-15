import Product from "../Model/productModel.js";
import ApiFeature from "../Utils/ApiFeature.js";

export const getAllProduct = async (req, res) => {
  try {
    let Feature = new ApiFeature(Product.find(), req.query)
      .Filter()
      .sort()
      .paginate();

    // Get total count for pagination using the same filter
    const totalProducts = await Product.countDocuments();
    const Products = await Feature.Find_method.lean();
    const page = Feature.page || 1;
    const limit = Feature.limit || 10;
    const totalPages = Math.ceil(totalProducts / limit);

    // If no books found, respond with failure
    if (!Products || Products.length === 0) {
      return res.status(404).json({
        status: "fail",
        message: "No Products found",
      });
    }

    // Successful retrieval
    res.status(200).json({
      status: "success",
      result: Products.length,
      message: "This is a list of all Products",
      data: Products ,
      pagination: {
        currentPage: page,
        totalPages: totalPages,
        totalProducts: totalProducts,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server error");
    return;
  }
};

export const getProductById = async (req, res) => {
  try {
    const id = req.params.id;
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        status: "fail",
        message: "product not found",
      });
    }
    return res.status(200).json({
      status: "success",
      message: "product found",
      data: product,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, brand, stock, image } =
      req.body;

    // Check if all required fields are provided
    if (
      !name ||
      !description ||
      !price ||
      !category ||
      !brand ||
      !stock ||
      !image
    ) {
      return res.status(400).json({
        status: "Fail",
        message:
          "Please provide all required fields: name, description, price, category, brand",
      });
    }

    // Check for existing Product
    const ExistProduct = await Product.findOne({ name });
    console.log(
      "🔍 Existing Product check:",
      ExistProduct ? "Product exists" : "No Product found"
    );

    if (ExistProduct) {
      return res.status(400).json({
        status: "Fail",
        message: "Product already exists",
      });
    }
    const NewProduct = await Product.create({
      name,
      description,
      price,
      category,
      brand,
      stock,
      image,
    });

    res.status(201).json({
      status: "Success",
      data: {
        Product: NewProduct,
      },
      message: "Product created successfully"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const new_Update = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!new_Update) {
      return res.status(404).json({
        status: "fail",
        message: "Data Not Modified",
      });
    }
    return res.status(200).json({
      status: "success",
      Product: new_Update,
      message: "Data Updated",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const product = await Product.findByIdAndRemove(id, req.body);
    res.status(202).json({
      status: "Success",
      data: null,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
