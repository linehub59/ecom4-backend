const {
  db
} = require("../config/firebase");

const collection = db.collection("carts");

exports.addToCart = async (userId, productId, item) => {
  const cartQuery = await collection
  .where("userId", "==", userId)
  .where("productId", "==", productId)
  .get();

  if (!cartQuery.empty) {
    // Update existing
    const doc = cartQuery.docs[0];
    await doc.ref.update({
      count: doc.data().count + 1
    });
    return {
      id: doc.id,
      ...doc.data()
    };
  } else {
    // Create new
    const docRef = await collection.add({
      userId: userId,
      ...item
    });
    return {
      id: docRef.id,
      ...item
    };
  }

};

exports.getCart = async (userId) => {
  const snapshot = await collection
  .where("userId", "==", userId)
  .get();

  const cartItems = [];

  snapshot.forEach(doc => {
    cartItems.push({
      id: doc.id,
      ...doc.data()
    });
  });

  // 2. Get product IDs
  const productIds = cartItems.map(item => item.productId);

  // 3. Fetch products
  const productPromises = productIds.map(id =>
    db.collection("products").doc(id).get()
  );

  const productDocs = await Promise.all(productPromises);

  const productsMap = {};
  productDocs.forEach(doc => {
    if (doc.exists) {
      productsMap[doc.id] = doc.data();
    }
  });

  // 4. Combine + calculate total
  let shippingFee = 0;
  let subTotal = 0;
  let total = 0;
  let percent = 0.2;

  const fullCart = cartItems.map(item => {
    const product = productsMap[item.productId];

    if (!product) return null;

    subTotal += product.price * item.count;
    shippingFee = percent * subTotal;
    total = subTotal + shippingFee;

    return {
      id: item.id,
      count: item.count,
      product: {
        id: item.productId,
        ...product
      }
    };
  }).filter(Boolean);

  // 5. Send response
  return ({
    cart: fullCart,
    subTotal,
    shippingFee,
    total
  });




};

exports.updateCartItem = async (id, data) => {

  await collection.doc(id).update({
    count: data.count
  });

};

exports.deleteCartItem = async (id) => {
  await collection.doc(id).delete();
};