const order = {
  customer: { name: "Mai", city: "Đà Nẵng" },
  items: [
    { name: "Sổ", price: 30000, quantity: 2 },
    { name: "Bút", price: 10000, quantity: 3 },
  ],
  discount: 0.1,
};

const tinhTongTruocGiam = (items) => {
  let tong = 0;
  for (let i = 0; i < items.length; i++) {
    const { price, quantity } = items[i];
    tong += price * quantity;
  }
  return tong;
};

const tinhTienGiam = (tongTruocGiam, discount) => tongTruocGiam * discount;

function taoHoaDon(order) {
  const { customer, items, discount } = order;
  const { name, city } = customer;
  const tongTruocGiam = tinhTongTruocGiam(items);
  const tienGiam = tinhTienGiam(tongTruocGiam, discount);
  const tongCuoi = tongTruocGiam - tienGiam;
  return {
    tenKhach: name,
    thanhPho: city,
    items: items,
    tongTruocGiam: tongTruocGiam,
    tienGiam: tienGiam,
    tongCuoi: tongCuoi,
  };
}

function inHoaDon(hoaDon) {
  const { tenKhach, thanhPho, items, tongTruocGiam, tienGiam, tongCuoi } =
    hoaDon;
  console.log("Hóa đơn của khách:", tenKhach, "-", thanhPho);
  for (let i = 0; i < items.length; i++) {
    const { name, price, quantity } = items[i];
    console.log("-", name + ":", price, "x", quantity, "=", price * quantity);
  }
  console.log("Tổng trước giảm:", tongTruocGiam + "đ");
  console.log("Tiền giảm:", tienGiam + "đ");
  console.log("Tổng cuối:", tongCuoi + "đ");
}

const hoaDon = taoHoaDon(order);
inHoaDon(hoaDon);
console.log("Dữ liệu gốc không bị thay đổi:", order.discount === 0.1);
