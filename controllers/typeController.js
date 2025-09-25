// controllers/typeController.js
exports.getTypePage = (req, res) => {
  res.render('foodviews/type', {
    title: "อาหารคาว" // ประเภทอาหารที่ชอบ
  });
}