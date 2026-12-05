// prisma/seed.ts
import { db as prisma } from "../lib/db";

const products = [
  { id: "1", name: 'Wireless Headset', nameAr: 'سماعات لاسلكية', price: 29.99, image: '/headset.jpg', category: 'إلكترونيات', categorySlug: 'electronics', stock: 15 },
  { id: "2", name: 'Colored Markers', nameAr: 'ماركرات ملونة', price: 7.99, image: '/markers.jpg', category: 'أدوات مكتبية', categorySlug: 'office', stock: 50 },
  { id: "3", name: 'Pencils Set', nameAr: 'أقلام رصاص', price: 4.99, image: '/pencils.jpg', category: 'أدوات مكتبية', categorySlug: 'office', stock: 80 },
  { id: "4", name: 'Notebook', nameAr: 'دفتر ملاحظات', price: 5.99, image: '/notebook.jpg', category: 'أدوات مكتبية', categorySlug: 'office', stock: 40 },
  { id: "5", name: 'Wireless Mouse', nameAr: 'ماوس لاسلكي', price: 19.99, image: '/mouse.jpg', category: 'إلكترونيات', categorySlug: 'electronics', stock: 20 },
  { id: "6", name: 'Desk Lamp', nameAr: 'مصباح مكتبي', price: 24.99, image: '/lamp.jpg', category: 'المنزل', categorySlug: 'home', stock: 12 },
  { id: "7", name: 'Highlighters', nameAr: 'أقلام تظليل', price: 6.49, image: '/highlighters.jpg', category: 'أدوات مكتبية', categorySlug: 'office', stock: 60 },
  { id: "8", name: 'Pens Set', nameAr: 'أقلام حبر جاف', price: 3.99, image: '/pens.jpg', category: 'أدوات مكتبية', categorySlug: 'office', stock: 100 },
  { id: "9", name: 'Printing Paper A4', nameAr: 'ورق طباعة A4', price: 8.99, image: '/sheets.jpg', category: 'أدوات مكتبية', categorySlug: 'office', stock: 200 },
  { id: "10", name: 'Laminate Sheets', nameAr: 'أوراق تغليف', price: 11.99, image: '/laminate.jpg', category: 'أدوات مكتبية', categorySlug: 'office', stock: 30 },
  { id: "11", name: 'Cardstock Paper', nameAr: 'ورق كارتون ملون', price: 9.49, image: '/cardstock.jpg', category: 'أدوات مكتبية', categorySlug: 'office', stock: 45 },
  { id: "12", name: 'Tape Rolls', nameAr: 'شريط لاصق', price: 2.49, image: '/tape.jpg', category: 'أدوات مكتبية', categorySlug: 'office', stock: 150 },
  { id: "13", name: 'Envelopes Pack', nameAr: 'مظاريف بريدية', price: 4.29, image: '/envelopes.jpg', category: 'أدوات مكتبية', categorySlug: 'office', stock: 70 },
  { id: "14", name: 'Paper File', nameAr: 'ملف ورق', price: 3.49, image: '/paper.jpg', category: 'أدوات مكتبية', categorySlug: 'office', stock: 55 },
  { id: "15", name: 'Wooden Door', nameAr: 'باب خشبي', price: 189.99, image: '/door.jpg', category: 'المنزل', categorySlug: 'home', stock: 5 },
  { id: "16", name: 'Laptop', nameAr: 'لابتوب', price: 899.99, image: '/laptop.jpg', category: 'إلكترونيات', categorySlug: 'electronics', stock: 8 },
  { id: "17", name: 'Running Shoes', nameAr: 'حذاء رياضي', price: 59.99, image: '/shoes.jpg', category: 'أحذية', categorySlug: 'shoes', stock: 25 },
  { id: "18", name: 'Blouse', nameAr: 'بلوزة', price: 99, image: '/t-shirt.jpg', category: 'ملابس', categorySlug: 'clothes', stock: 60 },
  { id: "19", name: 'Handbag', nameAr: 'حقيبة يد', price: 39.99, image: '/bag.jpg', category: 'حقائب', categorySlug: 'bags', stock: 18 },
  { id: "20", name: 'Alarm Clock', nameAr: 'ساعة منبه', price: 22.99, image: '/oclock.jpg', category: 'ساعات', categorySlug: 'watches', stock: 14 },
  { id: "21", name: 'Football', nameAr: 'كرة قدم', price: 17.99, image: '/ball.jpg', category: 'رياضة', categorySlug: 'sports', stock: 40 },
  { id: "22", name: 'Makeup Set', nameAr: 'طقم مكياج', price: 34.99, image: '/makup.jpg', category: 'جمال', categorySlug: 'beauty', stock: 22 },
  { id: "23", name: 'House', nameAr: 'منزل', price: 27.99, image: '/house.jpg', category: 'المنزل', categorySlug: 'home', stock: 16 },
  { id: "24", name: 'Patterned Blouse', nameAr: 'بلوزة مزخرفة', price: 14.99, image: '/shirt.jpg', category: 'ملابس', categorySlug: 'clothes', stock: 60 },
];

async function main() {
  await prisma.userRole.updateMany({
    where: { isDefault: true, slug: { not: "customer" } },
    data: { isDefault: false },
  });

  await prisma.userRole.upsert({
    where: { slug: "customer" },
    update: {
      name: "عميل",
      description: "الدور الافتراضي للعملاء المسجلين",
      isDefault: true,
    },
    create: {
      slug: "customer",
      name: "عميل",
      description: "الدور الافتراضي للعملاء المسجلين",
      isDefault: true,
    },
  });

  await prisma.userRole.upsert({
    where: { slug: "admin" },
    update: {
      name: "مدير النظام",
      description: "مسؤول إدارة المتجر والنظام",
      isDefault: false,
    },
    create: {
      slug: "admin",
      name: "مدير النظام",
      description: "مسؤول إدارة المتجر والنظام",
      isDefault: false,
    },
  });

  console.log("✅ تم إعداد دوري العميل ومدير النظام.");
  console.log("🌱 بدء إضافة المنتجات...");

  for (const product of products) {
    const data = { ...product, nameEn: product.name };
    const { id, ...updateData } = data;
    await prisma.product.upsert({
      where: { id },
      update: updateData,
      create: data,
    });
    console.log(`✅ تمت إضافة/تحديث: ${product.nameAr}`);
  }

  console.log("🎉 تم الانتهاء من إضافة كل المنتجات!");
}

main()
  .catch((e) => {
    console.error("❌ حدث خطأ:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });