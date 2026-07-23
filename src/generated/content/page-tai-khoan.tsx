// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import { createElement, Fragment, type ElementType, type ReactNode } from "react";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

export default function TaiKhoanContent() {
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
                {"id":"post-22","className":"post-22 page type-page status-publish hentry"},
                h(
                  "div",
                  {"className":"wrap_title"},
                  h(
                    "div",
                    {"className":"time_box"},
                    " 28 ",
                    h(
                      "span",
                      null,
                      "Tháng"
                    ),
                    " 09"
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
                      "Tài khoản"
                    )
                  )
                ),
                h(
                  "div",
                  {"className":"entry-content"},
                  h(
                    "div",
                    {"className":"woocommerce"},
                    h(
                      "div",
                      {"className":"woocommerce-notices-wrapper"}
                    ),
                    h(
                      "h2",
                      null,
                      "Login"
                    ),
                    h(
                      "form",
                      {"className":"woocommerce-form woocommerce-form-login login","method":"post"},
                      h(
                        "p",
                        {"className":"woocommerce-form-row woocommerce-form-row--wide form-row form-row-wide"},
                        " ",
                        h(
                          "label",
                          {"htmlFor":"username"},
                          "Username or email address ",
                          h(
                            "span",
                            {"className":"required"},
                            "*"
                          )
                        ),
                        " ",
                        h(
                          "input",
                          {"type":"text","className":"woocommerce-Input woocommerce-Input--text input-text","name":"username","id":"username","autoComplete":"username","defaultValue":""}
                        )
                      ),
                      h(
                        "p",
                        {"className":"woocommerce-form-row woocommerce-form-row--wide form-row form-row-wide"},
                        " ",
                        h(
                          "label",
                          {"htmlFor":"password"},
                          "Password ",
                          h(
                            "span",
                            {"className":"required"},
                            "*"
                          )
                        ),
                        " ",
                        h(
                          "input",
                          {"className":"woocommerce-Input woocommerce-Input--text input-text","type":"password","name":"password","id":"password","autoComplete":"current-password"}
                        )
                      ),
                      h(
                        "p",
                        {"className":"form-row"},
                        " ",
                        h(
                          "input",
                          {"type":"hidden","id":"woocommerce-login-nonce","name":"woocommerce-login-nonce","defaultValue":"8611b6b6bc"}
                        ),
                        h(
                          "input",
                          {"type":"hidden","name":"_wp_http_referer","defaultValue":"/tai-khoan/"}
                        ),
                        " ",
                        h(
                          "button",
                          {"type":"submit","className":"woocommerce-Button button","name":"login","value":"Log in"},
                          "Log in"
                        ),
                        " ",
                        h(
                          "label",
                          {"className":"woocommerce-form__label woocommerce-form__label-for-checkbox inline"},
                          " ",
                          h(
                            "input",
                            {"className":"woocommerce-form__input woocommerce-form__input-checkbox","name":"rememberme","type":"checkbox","id":"rememberme","defaultValue":"forever"}
                          ),
                          " ",
                          h(
                            "span",
                            null,
                            "Remember me"
                          ),
                          " "
                        )
                      ),
                      h(
                        "p",
                        {"className":"woocommerce-LostPassword lost_password"},
                        " ",
                        h(
                          "a",
                          {"href":"/tai-khoan/lost-password/"},
                          "Lost your password?"
                        )
                      )
                    )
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
                      {"className":"share-social","href":"http://www.facebook.com/sharer.php?u=/tai-khoan/","target":"_blank","\"":""},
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
                      {"className":"share-social","href":"https://twitter.com/share?url=/tai-khoan/"},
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
                      {"className":"share-social","href":"https://plus.google.com/share?&hl=en&url=/tai-khoan/"},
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
