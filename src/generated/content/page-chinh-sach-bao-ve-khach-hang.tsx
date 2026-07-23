// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import { createElement, Fragment, type ElementType, type ReactNode } from "react";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

export default function ChinhSachBaoVeKhachHangContent() {
  return h(
    Fragment,
    null,
    h(
      "div",
      {"className":"space-top"}
    ),
    h(
      "div",
      {"className":"single_content"},
      h(
        "div",
        {"className":"container"},
        h(
          "div",
          {"className":"row"},
          h(
            "div",
            {"className":"col-sm-8"},
            h(
              "div",
              {"className":"border_gray"},
              h(
                "div",
                {"className":"border_line"}
              ),
              h(
                "article",
                {"id":"post-1111","className":"post-1111 page type-page status-publish hentry"},
                h(
                  "div",
                  {"className":"wrap_title"},
                  h(
                    "div",
                    {"className":"time_box"},
                    " 09 ",
                    h(
                      "span",
                      null,
                      "Tháng"
                    ),
                    " 03"
                  ),
                  h(
                    "div",
                    {"className":"title_red "},
                    " ",
                    h(
                      "span",
                      null,
                      "BÀI VIẾT"
                    ),
                    h(
                      "h1",
                      null,
                      "Chính sách bảo vệ khách hàng"
                    )
                  )
                ),
                h(
                  "div",
                  {"className":"entry-content"},
                  h(
                    "p",
                    null,
                    h(
                      "strong",
                      null,
                      h(
                        "em",
                        null,
                        "1.  Mục đích và phạm vi thu thập"
                      )
                    )
                  ),
                  h(
                    "p",
                    null,
                    "Khi khách hàng liên hệ đặt bàn qua tổng đài, nhân viên chúng tôi có thể yêu cầu khách hàng cung cấp các thông tin cá nhân như họ tên, giới tính, số điện thoại, công ty,…… Các thông tin chỉ được sử dụng để nhân viên chúng tôi tư vấn và phục vụ khách hàng một cách tốt nhất."
                  ),
                  h(
                    "p",
                    null,
                    "Nếu phát hiện các thông tin cá nhân của mình bị sử dụng trái phép, khách hàng vui lòng phản ánh để chúng tôi có biện pháp giải quyết phù hợp."
                  ),
                  h(
                    "p",
                    null,
                    h(
                      "strong",
                      null,
                      h(
                        "em",
                        null,
                        "2.  Phạm vi sử dụng thông tin"
                      )
                    )
                  ),
                  h(
                    "p",
                    null,
                    "Công ty sử dụng thông tin khách hàng để:"
                  ),
                  h(
                    "p",
                    null,
                    "– Cung cấp các dịch vụ, gửi các thông báo về chương trình khuyến mại (nếu có),…"
                  ),
                  h(
                    "p",
                    null,
                    "– Liên lạc và giải quyết với khách hàng trong những trường hợp đặc biệt."
                  ),
                  h(
                    "p",
                    null,
                    "– Không sử dụng thông tin cá nhân của khách hàng ngoài mục đích xác nhận đặt bàn và các hoạt động khác liên quan tới dịch vụ cung cấp của chúng tôi"
                  ),
                  h(
                    "p",
                    null,
                    "– Trong trường hợp có yêu cầu của pháp luật: Công ty có trách nhiệm hợp tác cung cấp thông tin khách hàng khi có yêu cầu từ cơ quan tư pháp bao gồm: Viện kiểm sát, tòa án, cơ quan công an điều tra liên quan đến hành vi vi phạm pháp luật nào đó của khách hàng. Ngoài ra, không ai có quyền xâm phạm vào thông tin cá nhân của khách hàng."
                  ),
                  h(
                    "p",
                    null,
                    h(
                      "strong",
                      null,
                      h(
                        "em",
                        null,
                        "3.  Thời gian lưu trữ thông tin"
                      )
                    )
                  ),
                  h(
                    "p",
                    null,
                    "Thông tin cá nhân của khách hàng sẽ được lưu trữ để cung cấp dịch vụ chăm sóc khách hàng và sẽ hủy bỏ khi có yêu cầu từ khách hàng."
                  ),
                  h(
                    "p",
                    null,
                    h(
                      "strong",
                      null,
                      h(
                        "em",
                        null,
                        "4.  Địa chỉ của đơn vị thu thập và quản lý thông tin cá nhân"
                      )
                    )
                  ),
                  h(
                    "p",
                    null,
                    "Công ty trách nhiệm hữu hạn Đậu Homemade"
                  ),
                  h(
                    "p",
                    null,
                    "Địa chỉ: 06, Hồng Hà, phường 2, quận Tân Bình",
                    h(
                      "br",
                      null
                    ),
                    " Điện thoại liên hệ: (028) 62885577"
                  ),
                  h(
                    "p",
                    null,
                    "Email: ",
                    h(
                      "a",
                      {"href":"mailto:info@dauhomemade.com"},
                      "info@dauhomemade.com"
                    )
                  ),
                  h(
                    "p",
                    null,
                    h(
                      "strong",
                      null,
                      h(
                        "em",
                        null,
                        ".  Phương tiện và công cụ để người dùng tiếp cận và chỉnh sửa dữ liệu cá nhân của mình."
                      )
                    )
                  ),
                  h(
                    "p",
                    null,
                    "– Khách hàng có thể yêu cầu chúng tôi chỉnh sửa thông tin cá nhân khách hàng khi có thay đổi để chúng tôi chăm sóc khách hàng một cách tốt nhất.."
                  ),
                  h(
                    "p",
                    null,
                    "– Khách hàng cũng có thể gửi phản hồi tới chúng tôi qua website. Khi tiếp nhận những phản hồi này, chúng tôi sẽ xác nhận lại thông tin, trường hợp đúng như phản ánh của thành viên, tùy theo mức độ chúng tôi sẽ có những biện pháp xử lý kịp thời."
                  ),
                  h(
                    "p",
                    null,
                    h(
                      "strong",
                      null,
                      h(
                        "em",
                        null,
                        "6.  Cam kết bảo mật thông tin cá nhân khách hàng"
                      )
                    )
                  ),
                  h(
                    "p",
                    null,
                    "– Thông tin cá nhân của khách hàng được cam kết bảo mật tuyệt đối theo chính sách bảo vệ thông tin cá nhân của website. Việc thu thập và sử dụng thông tin chỉ được thực hiện khi có sự đồng ý của khách hàng đó trừ những trường hợp pháp luật có quy định khác."
                  ),
                  h(
                    "p",
                    null,
                    "– Không sử dụng, không chuyển giao, cung cấp hay tiết lộ cho bên thứ 3 nào về thông tin cá nhân khi không có sự cho phép đồng ý từ khách hàng"
                  ),
                  h(
                    "p",
                    null,
                    "– Trong trường hợp máy chủ lưu trữ thông tin bị hacker tấn công dẫn đến mất mát dữ liệu cá nhân thành viên, website sẽ có trách nhiệm thông báo vụ việc cho cơ quan chức năng điều tra xử lý kịp thời và thông báo cho khách hàng được biết."
                  ),
                  h(
                    "p",
                    null,
                    "– Ban quản lý website yêu cầu khách hàng khi liên hệ phải cung cấp các thông tin cần thiết để chúng tôi hỗ trợ phục vụ khách hàng tốt nhất. Chúng tôi không chịu trách nhiệm cũng như không giải quyết mọi khiếu nại có liên quan đến quyền lợi của khách hàng nếu xét thấy tất cả thông tin khách hàng cung cấp khi liên hệ ban đầu là không chính xác."
                  )
                )
              ),
              h(
                "div",
                {"className":"text-center"},
                h(
                  "ul",
                  {"className":"list-inline share_social"},
                  h(
                    "li",
                    {"className":"active list-inline-item"},
                    h(
                      "a",
                      {"href":"javascript:;"},
                      h(
                        "i",
                        {"className":"fa fa-share-alt","aria-hidden":"true"}
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"list-inline-item"},
                    h(
                      "a",
                      {"className":"share-social","href":"http://www.facebook.com/sharer.php?u=/chinh-sach-bao-ve-khach-hang/","target":"_blank","\"":""},
                      h(
                        "i",
                        {"className":"fa fa-facebook","aria-hidden":"true"}
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"list-inline-item"},
                    h(
                      "a",
                      {"className":"share-social","href":"https://twitter.com/share?url=/chinh-sach-bao-ve-khach-hang/"},
                      h(
                        "i",
                        {"className":"fa fa-twitter","aria-hidden":"true"}
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"list-inline-item"},
                    h(
                      "a",
                      {"className":"share-social","href":"https://plus.google.com/share?&hl=en&url=/chinh-sach-bao-ve-khach-hang/"},
                      h(
                        "i",
                        {"className":"fa fa-google-plus","aria-hidden":"true"}
                      )
                    )
                  )
                )
              )
            )
          ),
          h(
            "div",
            {"className":"col-sm-4"},
            h(
              "div",
              {"className":"list_post"},
              h(
                "div",
                {"className":"border_gray"},
                h(
                  "div",
                  {"className":"border_line"}
                ),
                h(
                  "div",
                  {"className":"title_red"},
                  "Tin mới nhất"
                ),
                h(
                  "div",
                  {"className":"post_item"},
                  h(
                    "figure",
                    {"className":"mark_img"},
                    " ",
                    h(
                      "img",
                      {"width":"400","height":"270","src":"/apps/uploads/2026/07/IMG_9941-400x270.jpg","className":"img-fluid zoom wp-post-image","alt":"","decoding":"async","loading":"lazy"}
                    )
                  ),
                  h(
                    "div",
                    {"className":"date_info"},
                    " 17 Giờ 07 Phút - 13 tháng 07 2026"
                  ),
                  h(
                    "div",
                    {"className":"title_post title_gray"},
                    " ",
                    h(
                      "a",
                      {"href":"/dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon/"},
                      "ĐẬU 42 NGUYỄN TRƯỜNG TỘ – KHÔNG GIAN HÀ NỘI HERITAGE GIỮA LÒNG SÀI GÒN"
                    )
                  ),
                  h(
                    "p",
                    null,
                    "NGÔI NHÀ MỚI CỦA ĐẬU Ngôi nhà mới của Đậu tọa lạc trên con đường Nguyễn Trường tộ, phường Xóm…"
                  ),
                  " ",
                  h(
                    "a",
                    {"href":"/dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon/","className":"read_more"},
                    "ĐỌC TIẾP"
                  )
                ),
                h(
                  "div",
                  {"className":"post_item"},
                  h(
                    "figure",
                    {"className":"mark_img"},
                    " ",
                    h(
                      "img",
                      {"width":"400","height":"270","src":"/apps/uploads/2026/07/DSC03158-400x270.jpg","className":"img-fluid zoom wp-post-image","alt":"","decoding":"async","loading":"lazy"}
                    )
                  ),
                  h(
                    "div",
                    {"className":"date_info"},
                    " 10 Giờ 07 Phút - 11 tháng 07 2026"
                  ),
                  h(
                    "div",
                    {"className":"title_post title_gray"},
                    " ",
                    h(
                      "a",
                      {"href":"/nha-moi-42-nguyen-truong-to-moi-ca-nha-ghe-choi/"},
                      "NHÀ MỚI 42 NGUYỄN TRƯỜNG TỘ MỜI CẢ NHÀ GHÉ CHƠI"
                    )
                  ),
                  h(
                    "p",
                    null,
                    "​Thưa cả nhà, Sau những ngày tất bật chuẩn bị, hôm nay căn nhà mới của Đậu đã chính thức…"
                  ),
                  " ",
                  h(
                    "a",
                    {"href":"/nha-moi-42-nguyen-truong-to-moi-ca-nha-ghe-choi/","className":"read_more"},
                    "ĐỌC TIẾP"
                  )
                ),
                h(
                  "div",
                  {"className":"post_item"},
                  h(
                    "figure",
                    {"className":"mark_img"},
                    " ",
                    h(
                      "img",
                      {"width":"400","height":"270","src":"/apps/uploads/2026/07/Untitled-3-01-400x270.png","className":"img-fluid zoom wp-post-image","alt":"","decoding":"async","loading":"lazy"}
                    )
                  ),
                  h(
                    "div",
                    {"className":"date_info"},
                    " 12 Giờ 07 Phút - 01 tháng 07 2026"
                  ),
                  h(
                    "div",
                    {"className":"title_post title_gray"},
                    " ",
                    h(
                      "a",
                      {"href":"/quay-nong-ha-noi-mon-ngon-moi-nha-dau/"},
                      "QUẨY NỐNG HÀ NỘI – MÓN NGON MỚI NHÀ ĐẬU"
                    )
                  ),
                  h(
                    "p",
                    null,
                    "Có những món ăn không chỉ để no, mà còn để nhớ. Giống như hình ảnh đôi quẩy vàng ruộm,…"
                  ),
                  " ",
                  h(
                    "a",
                    {"href":"/quay-nong-ha-noi-mon-ngon-moi-nha-dau/","className":"read_more"},
                    "ĐỌC TIẾP"
                  )
                )
              )
            )
          )
        )
      )
    )
  );
}
