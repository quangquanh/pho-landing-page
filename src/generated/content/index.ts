export { SiteFooter, SiteHeader, SiteOverlays } from "./site-chrome";
import HomeContent from "./home";
import MenuContent from "./page-menu";
import MuaRoiNuocContent from "./page-mua-roi-nuoc";
import TuyenDungContent from "./page-tuyen-dung";
import CuaHangContent from "./page-cua-hang";
import TinTucContent from "./page-tin-tuc";
import NhuongQuyenDauHomemadeContent from "./page-nhuong-quyen-dau-homemade";
import ChinhSachBaoVeKhachHangContent from "./page-chinh-sach-bao-ve-khach-hang";
import ChinhSachDoiTraContent from "./page-chinh-sach-doi-tra";
import TaiKhoanContent from "./page-tai-khoan";
import GioHangContent from "./page-gio-hang";
import ThanhToanContent from "./page-thanh-toan";
import CamOnDatBanContent from "./page-cam-on-dat-ban";
import Dau42NguyenTruongToKhongGianHaNoiHeritageGiuaLongSaiGonContent from "./articles-dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon";
import BunDauHomemade2Content from "./products-bun-dau-homemade-2";

export { HomeContent };
export const pageComponents = {
  "menu": MenuContent,
  "mua-roi-nuoc": MuaRoiNuocContent,
  "tuyen-dung": TuyenDungContent,
  "cua-hang": CuaHangContent,
  "tin-tuc": TinTucContent,
  "nhuong-quyen-dau-homemade": NhuongQuyenDauHomemadeContent,
  "chinh-sach-bao-ve-khach-hang": ChinhSachBaoVeKhachHangContent,
  "chinh-sach-doi-tra": ChinhSachDoiTraContent,
  "tai-khoan": TaiKhoanContent,
  "gio-hang": GioHangContent,
  "thanh-toan": ThanhToanContent,
  "cam-on-dat-ban": CamOnDatBanContent,
} as const;
export const articleComponents = {
  "dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon": Dau42NguyenTruongToKhongGianHaNoiHeritageGiuaLongSaiGonContent,
} as const;
export const productComponents = {
  "bun-dau-homemade-2": BunDauHomemade2Content,
} as const;
