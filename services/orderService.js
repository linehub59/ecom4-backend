const {
  db
} = require("../config/firebase");

const collection = db.collection("orders");

exports.createOrder = async (userId, order) => {

  const cartSnap = await db.collection("carts")
  .where("userId", "==", userId)
  .get();


  if (cartSnap.empty) {
    return {
      message: "Cart is empty"
    };
  }

  const cartItems = [];
  for (let doc of cartSnap.docs) {
    const cartItem = doc.data();

    const productDoc = await db.collection("products")
    .doc(cartItem.productId)
    .get();

    if (!productDoc.exists) continue;

    const product = productDoc.data();


    cartItems.push({
      productId: cartItem.productId,
      name: product.name,
      price: product.price,
      count: cartItem.count,
      image: product.image
    });
  }



  // 3. Create order
  const orderRef = await collection.add({
    userId: userId,
    cartItems,
    ...order,
    status: "pending",
    createdAt: new Date()
  });

  // 4. Clear cart
  const batch = db.batch();
  cartSnap.docs.forEach(doc => batch.delete(doc.ref));
  await batch.commit();

  return {
    message: "Order created",
    orderId: orderRef.id,
    ...order
  };

};

exports.getCustomerOrders = async () => {


  const snapshot = await collection
  .orderBy("createdAt", "desc")
  .get();
  const orders = [];

  snapshot.forEach(doc => {
    const data = doc.data();

    let subTotal = 0;

    data.cartItems.forEach(item => {
      subTotal += item.price * item.count;
    });

    const shippingFee = 0.2 * subTotal;
    const total = subTotal + shippingFee;

    orders.push({
      id: doc.id,
      ...data,
      subTotal,
      shippingFee,
      total
    });
  });

  return orders;


};


exports.getOrders = async (userId) => {


  const snapshot = await collection
  .where("userId", "==", userId)
  .get();
  const orders = [];

  snapshot.forEach(doc => {
    const data = doc.data();

    let subTotal = 0;

    data.cartItems.forEach(item => {
      subTotal += item.price * item.count;
    });

    const shippingFee = 0.2 * subTotal;
    const total = subTotal + shippingFee;

    orders.push({
      id: doc.id,
      ...data,
      subTotal,
      shippingFee,
      total
    });
  });

  return orders;


};

exports.updateOrderStatus = async (id, data) => {

  const orderRef = await collection.doc(id);
  const doc = await orderRef.get();

  // Check if product exists
  if (!doc.exists) {
    return {
      message: "order not found"
    };
  }

  // Update product
  await orderRef.update({
    ...data
  });

  const updatedDoc = await orderRef.get();

  return {
    message: updatedDoc.data()};

};