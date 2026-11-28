import express from "express";
import makeUploader from "./libs/utils/uploader";
import storeController from "./controllers/store.controller";
import productController from "./controllers/product.controller";
const routerAdmin = express.Router();

routerAdmin.get("/", storeController.goHome);
/** Restaurant */
routerAdmin
  .get("/login", storeController.getLogin)
  .post("/login/", storeController.processLogin);

routerAdmin
  .get("/signup", storeController.getSignup)
  .post(
    "/signup",
    makeUploader("members").single("memberImage"),
    storeController.processSignup,
  );

routerAdmin.get("/logout", storeController.logout);
// routerAdmin.get("/check-me", storeController.checkAuthSession);

/** Product */
routerAdmin.get("/product/all", productController.getAllProducts);
routerAdmin.post(
  "/product/create",
  makeUploader("products").array("productImages", 5),
  productController.createNewProduct,
);
routerAdmin.post(
  "/product/:id",

  productController.updateChosenProduct,
);

export default routerAdmin;
