// 🛍️ مصفوفة المنتجات
const products = [
  {
    name: "Laptop",
    category: "Electronics",
    price: 25000,
    inStock: true,
    rating: 4.7,
  },
  {
    name: "Smartphone",
    category: "Electronics",
    price: 15000,
    inStock: false,
    rating: 4.2,
  },
  {
    name: "Smart Watch",
    category: "Electronics",
    price: 900,
    inStock: true,
    rating: 4.5,
  },
  {
    name: "Headphones",
    category: "Electronics",
    price: 800,
    inStock: true,
    rating: 3.9,
  },
  {
    name: "T-shirt",
    category: "Clothing",
    price: 350,
    inStock: true,
    rating: 4.1,
  },
  {
    name: "Sneakers",
    category: "Clothing",
    price: 900,
    inStock: false,
    rating: 4.6,
  },
  {
    name: "Jacket",
    category: "Clothing",
    price: 1200,
    inStock: true,
    rating: 4.8,
  },
  {
    name: "Backpack",
    category: "Accessories",
    price: 500,
    inStock: true,
    rating: 4.3,
  },
  {
    name: "Sunglasses",
    category: "Accessories",
    price: 700,
    inStock: false,
    rating: 3.7,
  },
];

// 🧩 دالة عامة للطباعة
function printFilter(title, filteredProducts) {
  console.log(`\n🔹 ${title}:`);
  filteredProducts.forEach((p) => {
    console.log(`✅ ${p.name} - ${p.price} EGP - ⭐ ${p.rating}`);
  });
}

// 1️⃣ المنتجات المتوفرة فقط
const availableProducts = products.filter((p) => p.inStock === true);
printFilter("المنتجات المتوفرة", availableProducts);

// 2️⃣ المنتجات الأرخص من 1000 جنيه
const cheapProducts = products.filter((p) => p.price < 1000);
printFilter("المنتجات الأرخص من 1000 جنيه", cheapProducts);

// 3️⃣ المنتجات ذات التقييم العالي (4.5 فأكثر)
const highRatedProducts = products.filter((p) => p.rating >= 4.5);
printFilter("المنتجات ذات التقييم العالي", highRatedProducts);

// 4️⃣ منتجات إلكترونيات بسعر أقل من 5000 ومتوفرة
const electronicsUnder5000 = products.filter(
  (p) => p.category === "Electronics" && p.price < 5000 && p.inStock === true
);
printFilter("إلكترونيات أقل من 5000 ومتوفرة", electronicsUnder5000);
