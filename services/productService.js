const {
  db
} = require("../config/firebase");

const collection = db.collection("products");

exports.getAllProducts = async () => {
  const snapshot = await collection.get();
  return snapshot.docs.map(doc => ({
    id: doc.id, ...doc.data()
  }));
};

exports.getProductById = async (id) => {
  const doc = await collection.doc(id).get();
  if (!doc.exists) return {
    status: 404,
    message: "Product not found"
  };
  return {
    id: doc.id,
    ...doc.data()
  };
};

exports.updateProduct = async (id, data) => {

  const productRef = db.collection("products").doc(id);
  const doc = await productRef.get();

  // Check if product exists
  if (!doc.exists) {
    return {
      message: "Product not found"
    };
  }

  // Update product
  await productRef.update({
    ...data,
    updatedAt: new Date()
  });

  const updatedDoc = await productRef.get();

  return {
    message: "Product updated successfully",
    product: updatedDoc.data()
  };
};

exports.createProduct = async (data) => {
  const docRef = await collection.add(data);
  return {
    id: docRef.id,
    ...data
  };
};

exports.deleteProduct = async (id) => {
  await collection.doc(id).delete();
};

exports.deleteAllProducts = async () => {

  const snapshot = await db.collection("products").get();

  if (snapshot.empty) {
    return {
      message: "No products to delete"
    };
  }

  const batch = db.batch();

  snapshot.docs.forEach((doc) => {
    batch.delete(doc.ref);
  });

  await batch.commit();

  return {
    message: "All products deleted successfully",
    count: snapshot.size
  };

};