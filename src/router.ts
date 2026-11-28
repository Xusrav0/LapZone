import express from "express";
import memberController from "./controllers/member.controller";
import uploader from "./libs/utils/uploader";
const router = express.Router();

/** MEMBER **/
router.get("/member/restaurant", memberController.getRestaurant);
router.post("/member/login", memberController.login);
router.post("/member/signup", memberController.signup);
router.post("/member/logout", memberController.logout);
router.get("/member/detail", memberController.getMemberDetail);

router.post(
  "/member/update",
  uploader("members").single("memberImage"),
  memberController.updateMember,
);

router.get("/member/top-users", memberController.getTopUsers);
export default router;
