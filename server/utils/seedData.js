import Category from "../models/Category.model.js";
import Product from "../models/Product.model.js";

const demoCategories = [
  { name: "Men", image: "men-banner.webp" },
  { name: "Women", image: "women-banner.webp" },
  { name: "Kids", image: "kids-banner.webp" },
  { name: "Beauty", image: "offer-1.webp" },
  { name: "Home", image: "offer-2.webp" },
];

const demoProducts = [
  { name: "Classic Casual Shirt", price: 999, description: "Comfortable casual shirt for everyday wear.", stock: 20, category: "Men", image: "shirt-1.avif" },
  { name: "Premium Cotton Shirt", price: 1199, description: "Soft cotton shirt with a clean modern fit.", stock: 18, category: "Men", image: "shirt-2.avif" },
  { name: "Slim Fit Shirt", price: 1299, description: "Smart slim-fit shirt for casual and semi-formal looks.", stock: 15, category: "Men", image: "shirt-3.avif" },
  { name: "Denim Shirt", price: 1399, description: "Classic denim shirt with versatile styling.", stock: 12, category: "Men", image: "shirt-4.avif" },
  { name: "Everyday T-Shirt", price: 699, description: "Easy everyday t-shirt made for comfort.", stock: 25, category: "Men", image: "tshirt-1.avif" },
  { name: "Premium T-Shirt", price: 799, description: "Minimal premium t-shirt for daily styling.", stock: 22, category: "Men", image: "tshirt-2.avif" },
  { name: "Classic Jeans", price: 1599, description: "Classic denim jeans for everyday outfits.", stock: 16, category: "Men", image: "jeans-1.avif" },
  { name: "Blue Denim Jeans", price: 1699, description: "Comfortable blue denim jeans with a modern look.", stock: 14, category: "Men", image: "jeans-2.avif" },
  { name: "Casual Sneakers", price: 1999, description: "Comfortable sneakers for everyday use.", stock: 10, category: "Men", image: "sneakers-1.avif" },
  { name: "Running Shoes", price: 2299, description: "Lightweight shoes for active everyday movement.", stock: 11, category: "Men", image: "shoes-1.avif" },
  { name: "Sport Shoes", price: 2499, description: "Sport-inspired shoes with a comfortable sole.", stock: 9, category: "Men", image: "shoes-2.avif" },
  { name: "Winter Jacket", price: 2499, description: "Stylish jacket for cool weather.", stock: 8, category: "Men", image: "jacket-1.avif" },
  { name: "Casual Hoodie", price: 1499, description: "Soft hoodie for relaxed everyday outfits.", stock: 13, category: "Men", image: "hoodie-1.avif" },
  { name: "Classic Watch", price: 1799, description: "Simple everyday watch with a clean design.", stock: 7, category: "Men", image: "watch-1.avif" },
  { name: "Everyday Cap", price: 499, description: "Casual cap for everyday styling.", stock: 20, category: "Men", image: "cap-1.avif" },
  { name: "Structured Handbag", price: 1899, description: "Elegant handbag for everyday use.", stock: 10, category: "Women", image: "bag-1.avif" },
];

export const seedDemoData = async () => {
  try {
    const categoryMap = {};

    for (const item of demoCategories) {
      const category = await Category.findOneAndUpdate(
        { name: item.name },
        { $setOnInsert: item },
        { new: true, upsert: true }
      );
      categoryMap[item.name] = category._id;
    }

    const productCount = await Product.countDocuments();

    if (productCount === 0) {
      const products = demoProducts.map((item) => ({
        name: item.name,
        price: item.price,
        description: item.description,
        stock: item.stock,
        image: item.image,
        category: categoryMap[item.category],
      }));

      await Product.insertMany(products);
      console.log(`Demo data ready: ${products.length} products created.`);
      return;
    }

    const productsWithoutImages = await Product.find({
      $or: [{ image: { $exists: false } }, { image: "" }, { image: null }],
    }).limit(demoProducts.length);

    for (let i = 0; i < productsWithoutImages.length; i += 1) {
      const product = productsWithoutImages[i];
      const demo = demoProducts[i];
      product.image = demo.image;
      if (!product.category && categoryMap[demo.category]) {
        product.category = categoryMap[demo.category];
      }
      await product.save();
    }

    if (productsWithoutImages.length > 0) {
      console.log(`Fixed images for ${productsWithoutImages.length} existing products.`);
    }
  } catch (error) {
    console.log("Demo seed/repair error:", error.message);
  }
};
