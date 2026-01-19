// Create default categories
const Category = require('../models/Category');

async function seedCategories() {
  try {
    const existingCategories = await Category.countDocuments();
    
    if (existingCategories > 0) {
      console.log('Categories already exist');
      return;
    }

    const defaultCategories = [
      // Expense Categories
      {
        name: 'food',
        nameTh: '🍔 อาหารและเครื่องดื่ม',
        description: 'ร้านอาหาร ของว่าง เครื่องดื่ม',
        type: 'expense',
        color: '#f39c12',
        icon: 'fork'
      },
      {
        name: 'transport',
        nameTh: '🚗 ค่าเดินทาง',
        description: 'น้ำมันเชื้อเพลิง ค่าบัตรโดยสาร ค่าแท็กซี่',
        type: 'expense',
        color: '#3498db',
        icon: 'car'
      },
      {
        name: 'utilities',
        nameTh: '💡 ค่าสาธารณูปโภค',
        description: 'ไฟฟ้า น้ำ อินเทอร์เน็ต',
        type: 'expense',
        color: '#2ecc71',
        icon: 'lightbulb'
      },
      {
        name: 'entertainment',
        nameTh: '🎬 บันเทิง',
        description: 'หนัง คอนเสิร์ต เกม',
        type: 'expense',
        color: '#9b59b6',
        icon: 'play'
      },
      {
        name: 'shopping',
        nameTh: '🛍️ ช้อปปิ้ง',
        description: 'เสื้อผ้า รองเท้า สินค้าอื่นๆ',
        type: 'expense',
        color: '#e74c3c',
        icon: 'shopping-bag'
      },
      {
        name: 'health',
        nameTh: '🏥 สุขภาพ',
        description: 'ยา โรงพยาบาล ฟิตเนส',
        type: 'expense',
        color: '#1abc9c',
        icon: 'heart'
      },
      {
        name: 'education',
        nameTh: '📚 การศึกษา',
        description: 'หนังสือ คอร์สเรียน สมัครสอบ',
        type: 'expense',
        color: '#34495e',
        icon: 'book'
      },
      {
        name: 'other',
        nameTh: '📌 อื่นๆ',
        description: 'รายจ่ายอื่นๆ',
        type: 'expense',
        color: '#95a5a6',
        icon: 'tag'
      },
      // Income Categories
      {
        name: 'salary',
        nameTh: '💼 เงินเดือน',
        description: 'รายได้จากการทำงาน',
        type: 'income',
        color: '#27ae60',
        icon: 'briefcase'
      },
      {
        name: 'freelance',
        nameTh: '💻 Freelance',
        description: 'รายได้จากงานอิสระ',
        type: 'income',
        color: '#16a085',
        icon: 'laptop'
      },
      {
        name: 'investment',
        nameTh: '📈 การลงทุน',
        description: 'ผลกำไรจากการลงทุน',
        type: 'income',
        color: '#2980b9',
        icon: 'trending-up'
      },
      {
        name: 'bonus',
        nameTh: '🎁 โบนัส',
        description: 'โบนัส ปลายปี ปีใหม่',
        type: 'income',
        color: '#f1c40f',
        icon: 'gift'
      },
      {
        name: 'other_income',
        nameTh: '📌 รายได้อื่นๆ',
        description: 'รายได้อื่นๆ',
        type: 'income',
        color: '#95a5a6',
        icon: 'tag'
      }
    ];

    await Category.insertMany(defaultCategories);
    console.log('✅ Default categories created successfully');
  } catch (error) {
    console.error('❌ Error seeding categories:', error);
  }
}

module.exports = seedCategories;
