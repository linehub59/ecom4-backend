const {
  db
} = require("../config/firebase");

const collection = db.collection("wishlist");

exports.getWishlist = async () => {
  const snapshot = await collection.get();
  return snapshot.docs.map(doc => ({
    id: doc.id, ...doc.data()
  }));
};

exports.addWishlist = async (productId, item) => {

  const wishlistQuery = await collection
  .where("productId", "==", productId)
  .get();

  if (!wishlistQuery.empty) {
    // Update existing
    const doc = wishlistQuery.docs[0];
    const id = doc.id;
    await collection.doc(id).delete();
    return {
      message: "removed from wishlist"
    }

  } else {
    // Create new
    const docRef = await collection.add({
      ...item
    });
    return {
      id: docRef.id,
      ...item
    };
  }

};

exports.deleteWishlist = async (id) => {
  await collection.doc(id).delete();
};