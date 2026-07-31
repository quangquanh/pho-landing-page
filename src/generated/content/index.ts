export { SiteFooter, SiteHeader, SiteOverlays } from "./site-chrome";
import HomeContent from "./home";
import MenuContent from "./page-menu";
import CuaHangContent from "./page-cua-hang";
import TinTucContent from "./page-tin-tuc";
import NhuongQuyenBunQueConNgaContent from "./page-nhuong-quyen-bun-que-co-nga";
import ChinhSachBaoVeKhachHangContent from "./page-chinh-sach-bao-ve-khach-hang";
import ChinhSachDoiTraContent from "./page-chinh-sach-doi-tra";
import TaiKhoanContent from "./page-tai-khoan";
import GioHangContent from "./page-gio-hang";
import ThanhToanContent from "./page-thanh-toan";
import CamOnDatBanContent from "./page-cam-on-dat-ban";

export { HomeContent };
export const pageComponents = {
  "menu": MenuContent,
  "cua-hang": CuaHangContent,
  "tin-tuc": TinTucContent,
  "nhuong-quyen-bun-que-co-nga": NhuongQuyenBunQueConNgaContent,
  "chinh-sach-bao-ve-khach-hang": ChinhSachBaoVeKhachHangContent,
  "chinh-sach-doi-tra": ChinhSachDoiTraContent,
  "tai-khoan": TaiKhoanContent,
  "gio-hang": GioHangContent,
  "thanh-toan": ThanhToanContent,
  "cam-on-dat-ban": CamOnDatBanContent,
} as const;
