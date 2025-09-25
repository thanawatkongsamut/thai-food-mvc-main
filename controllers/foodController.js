// controllers/foodController.js
exports.getFoodPage = (req, res) => {
  res.render('foodviews/food', {
    title: "ข้าวผัดกุ้ง" // รายการอาหารที่ชอบ
  });
}