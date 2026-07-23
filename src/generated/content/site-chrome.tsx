// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import { createElement, Fragment, type ElementType, type ReactNode } from "react";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

export function SiteHeader() {
  return     h(
      "header",
      {"id":"header_site"},
      h(
        "div",
        {"className":"container"},
        h(
          "div",
          {"className":"row"},
          h(
            "div",
            {"className":"col-md-2 col-4"},
            " ",
            h(
              "a",
              {"href":"/"},
              h(
                "figure",
                null,
                " ",
                h(
                  "img",
                  {"src":"/apps/uploads/2018/09/logo.png","className":"img-fluid","alt":""}
                )
              ),
              " "
            ),
            h(
              "div",
              {"className":"menu_site"},
              " ",
              h(
                "img",
                {"src":"/apps/themes/bundau/img/icon_menu.png","className":"img-fluid","alt":""}
              ),
              " ",
              h(
                "span",
                null,
                "Menu"
              ),
              h(
                "div",
                {"className":"nav_primary"},
                h(
                  "ul",
                  {"id":"menu-menu-chinh","className":"list-unstyled"},
                  h(
                    "li",
                    {"id":"menu-item-267","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-home current-menu-item page_item page-item-6 current_page_item menu-item-267"},
                    h(
                      "a",
                      {"href":"/","aria-current":"page"},
                      "Trang chủ"
                    )
                  ),
                  h(
                    "li",
                    {"id":"menu-item-262","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-262"},
                    h(
                      "a",
                      {"href":"/menu/"},
                      "Menu"
                    )
                  ),
                  h(
                    "li",
                    {"id":"menu-item-263","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-263"},
                    h(
                      "a",
                      {"href":"/mua-roi-nuoc/"},
                      "Múa rối nước"
                    )
                  ),
                  h(
                    "li",
                    {"id":"menu-item-266","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-266"},
                    h(
                      "a",
                      {"href":"/tin-tuc/"},
                      "Tin tức – sự kiện"
                    )
                  ),
                  h(
                    "li",
                    {"id":"menu-item-264","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-264"},
                    h(
                      "a",
                      {"href":"/tuyen-dung/"},
                      "Tuyển dụng"
                    )
                  ),
                  h(
                    "li",
                    {"id":"menu-item-265","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-265"},
                    h(
                      "a",
                      {"href":"/cua-hang/"},
                      "Hệ thống cửa hàng"
                    )
                  ),
                  h(
                    "li",
                    {"id":"menu-item-67765","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-67765"},
                    h(
                      "a",
                      {"href":"/nhuong-quyen-dau-homemade/"},
                      "NHƯỢNG QUYỀN ĐẬU HOMEMADE"
                    )
                  )
                )
              )
            )
          ),
          h(
            "div",
            {"className":"col-md-7 col-8"},
            h(
              "div",
              {"className":"pull-right header_time d-none d-md-block"},
              " NGÀY ",
              h(
                "span",
                null,
                "BÚN"
              ),
              " THÁNG ",
              h(
                "span",
                null,
                "ĐẬU"
              ),
              " NĂM ",
              h(
                "span",
                null,
                "MẮM TÔM"
              )
            ),
            h(
              "div",
              {"className":"title_line_top"},
              " THỜI BÁO"
            ),
            h(
              "div",
              {"className":"text-center title_site_head"},
              " BÚN  ĐẬU"
            ),
            h(
              "div",
              {"className":"slogan_site text-center"},
              " TÂN THỜI - MÁT MẺ - TIỆN NGHI"
            ),
            h(
              "div",
              {"className":"special text-center d-block d-md-none"},
              " SỐ ĐẶC - BIỆT, DUY NHẤT CHỈ CÓ TẠI ĐẬU"
            )
          ),
          h(
            "div",
            {"className":"col-md-3 d-none d-md-block"},
            h(
              "div",
              {"className":"site_info text-center"},
              h(
                "div",
                {"className":"title_gray"},
                " Trụ sở"
              ),
              h(
                "div",
                {"className":"sub_title"},
                " ĐẬU HOMEMADE ",
                h(
                  "br",
                  null
                ),
                " BÚN ĐẬU MẮM TÔM & MORE"
              ),
              " ",
              h(
                "span",
                {"data-aos":"fade-righr"},
                "******"
              ),
              h(
                "div",
                {"className":"address_head_site"},
                " ",
                h(
                  "span",
                  null,
                  "Địa chỉ:"
                ),
                " 91 Xuân Thuỷ, phường Thảo Điền, quận 2, TP. Hồ Chí Minh"
              ),
              " ",
              h(
                "span",
                null,
                "******"
              ),
              h(
                "div",
                {"className":"phone_head_site"},
                " ",
                h(
                  "span",
                  null,
                  "Điện thoại:"
                ),
                " 0938088284"
              ),
              " ",
              h(
                "span",
                null,
                "******"
              ),
              h(
                "div",
                {"className":"email_head_site"},
                " ",
                h(
                  "span",
                  null,
                  "Email:"
                ),
                " info@dauhomemade.com"
              )
            )
          ),
          h(
            "div",
            {"className":"col-md-2"}
          ),
          h(
            "div",
            {"className":"col-md-7"},
            h(
              "div",
              {"className":"special text-center d-none d-md-block"},
              " SỐ ĐẶC - BIỆT, DUY NHẤT CHỈ CÓ TẠI ĐẬU"
            )
          ),
          h(
            "div",
            {"className":"col-md-3 text-center"},
            h(
              "ul",
              {"className":"language_box"},
              h(
                "li",
                {"className":"current-lang"},
                h(
                  "a",
                  {"href":"/"},
                  "Tiếng Việt"
                )
              ),
              h(
                "li",
                {"className":""},
                h(
                  "a",
                  {"href":"javascript:;","data-clone-backend-pending":"true"},
                  "English"
                )
              )
            )
          )
        )
      ),
      "   "
    );
}

export function SiteFooter() {
  return     h(
      "footer",
      {"id":"footer_site"},
      h(
        "div",
        {"className":"container"},
        h(
          "div",
          {"className":"box_follow"},
          h(
            "div",
            {"className":"title_red text-center"},
            h(
              "span",
              null,
              "ĐẶT BÀN NGAY"
            )
          ),
          h(
            "div",
            {"className":"wpcf7 no-js","id":"wpcf7-f382-o1","lang":"vi","dir":"ltr","data-wpcf7-id":"382"},
            h(
              "div",
              {"className":"screen-reader-response"},
              h(
                "p",
                {"role":"status","aria-live":"polite","aria-atomic":"true"}
              ),
              h(
                "ul",
                null
              )
            ),
            h(
              "form",
              {"action":"/#wpcf7-f382-o1","method":"post","className":"wpcf7-form init","aria-label":"Contact form","noValidate":true,"data-status":"init"},
              h(
                "fieldset",
                {"className":"hidden-fields-container"},
                h(
                  "input",
                  {"type":"hidden","name":"_wpcf7","defaultValue":"382"}
                ),
                h(
                  "input",
                  {"type":"hidden","name":"_wpcf7_version","defaultValue":"6.1.2"}
                ),
                h(
                  "input",
                  {"type":"hidden","name":"_wpcf7_locale","defaultValue":"vi"}
                ),
                h(
                  "input",
                  {"type":"hidden","name":"_wpcf7_unit_tag","defaultValue":"wpcf7-f382-o1"}
                ),
                h(
                  "input",
                  {"type":"hidden","name":"_wpcf7_container_post","defaultValue":"0"}
                ),
                h(
                  "input",
                  {"type":"hidden","name":"_wpcf7_posted_data_hash","defaultValue":""}
                )
              ),
              h(
                "p",
                null,
                "Đặt bàn ngay để nhận được sự phục vụ tốt nhất"
              ),
              h(
                "p",
                null,
                "đến từ Đậu Homemade"
              ),
              h(
                "div",
                {"className":"row justify-content-center"},
                h(
                  "div",
                  {"className":"col-sm-5"},
                  h(
                    "p",
                    null,
                    h(
                      "span",
                      {"className":"wpcf7-form-control-wrap","data-name":"full_name"},
                      h(
                        "input",
                        {"size":"40","maxLength":"400","className":"wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control my-3 input_style","aria-required":"true","aria-invalid":"false","placeholder":"Họ và tên","defaultValue":"","type":"text","name":"full_name"}
                      )
                    )
                  )
                ),
                h(
                  "div",
                  {"className":"col-sm-5"},
                  h(
                    "p",
                    null,
                    h(
                      "span",
                      {"className":"wpcf7-form-control-wrap","data-name":"phone_number"},
                      h(
                        "input",
                        {"size":"40","maxLength":"400","className":"wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control my-3 input_style","aria-required":"true","aria-invalid":"false","placeholder":"Số điện thoại","defaultValue":"","type":"text","name":"phone_number"}
                      )
                    )
                  )
                ),
                h(
                  "div",
                  {"className":"col-sm-7"},
                  h(
                    "p",
                    null,
                    h(
                      "span",
                      {"className":"wpcf7-form-control-wrap","data-name":"branch"},
                      h(
                        "select",
                        {"className":"wpcf7-form-control wpcf7-select wpcf7-validates-as-required form-control my-3 input_style","aria-required":"true","aria-invalid":"false","name":"branch"},
                        h(
                          "option",
                          {"value":"CHI NHÁNH NGUYỄN TRƯỜNG TỘ"},
                          "CHI NHÁNH NGUYỄN TRƯỜNG TỘ"
                        ),
                        h(
                          "option",
                          {"value":"CHI NHÁNH PHẠM VĂN NGHỊ"},
                          "CHI NHÁNH PHẠM VĂN NGHỊ"
                        ),
                        h(
                          "option",
                          {"value":"CHI NHÁNH QUỐC HƯƠNG"},
                          "CHI NHÁNH QUỐC HƯƠNG"
                        ),
                        h(
                          "option",
                          {"value":"CHI NHÁNH NGUYỄN VĂN TRÁNG"},
                          "CHI NHÁNH NGUYỄN VĂN TRÁNG"
                        ),
                        h(
                          "option",
                          {"value":"CHI NHÁNH PHAN XÍCH LONG"},
                          "CHI NHÁNH PHAN XÍCH LONG"
                        ),
                        h(
                          "option",
                          {"value":"CHI NHÁNH HỒNG HÀ"},
                          "CHI NHÁNH HỒNG HÀ"
                        ),
                        h(
                          "option",
                          {"value":"CHI NHÁNH NGUYỄN GIA TRÍ, BÌNH THẠNH"},
                          "CHI NHÁNH NGUYỄN GIA TRÍ, BÌNH THẠNH"
                        ),
                        h(
                          "option",
                          {"value":"CHI NHÁNH ĐỒNG ĐEN, TÂN BÌNH"},
                          "CHI NHÁNH ĐỒNG ĐEN, TÂN BÌNH"
                        )
                      )
                    )
                  )
                ),
                h(
                  "div",
                  {"className":"col-sm-3"},
                  h(
                    "p",
                    null,
                    h(
                      "span",
                      {"className":"wpcf7-form-control-wrap","data-name":"person_num"},
                      h(
                        "select",
                        {"className":"wpcf7-form-control wpcf7-select form-control my-3 input_style","aria-invalid":"false","name":"person_num"},
                        h(
                          "option",
                          {"value":"1 NGƯỜI"},
                          "1 NGƯỜI"
                        ),
                        h(
                          "option",
                          {"value":"2 NGƯỜI"},
                          "2 NGƯỜI"
                        ),
                        h(
                          "option",
                          {"value":"3 NGƯỜI"},
                          "3 NGƯỜI"
                        ),
                        h(
                          "option",
                          {"value":"4 NGƯỜI"},
                          "4 NGƯỜI"
                        ),
                        h(
                          "option",
                          {"value":"5 NGƯỜI"},
                          "5 NGƯỜI"
                        ),
                        h(
                          "option",
                          {"value":"6 NGƯỜI"},
                          "6 NGƯỜI"
                        ),
                        h(
                          "option",
                          {"value":"7 NGƯỜI"},
                          "7 NGƯỜI"
                        ),
                        h(
                          "option",
                          {"value":"8 NGƯỜI"},
                          "8 NGƯỜI"
                        ),
                        h(
                          "option",
                          {"value":"9 NGƯỜI"},
                          "9 NGƯỜI"
                        ),
                        h(
                          "option",
                          {"value":"10 NGƯỜI"},
                          "10 NGƯỜI"
                        ),
                        h(
                          "option",
                          {"value":"10 NGƯỜI TRỞ LÊN"},
                          "10 NGƯỜI TRỞ LÊN"
                        )
                      )
                    )
                  )
                ),
                h(
                  "div",
                  {"className":"col-sm-5"},
                  h(
                    "p",
                    null,
                    h(
                      "span",
                      {"className":"wpcf7-form-control-wrap","data-name":"date_info"},
                      h(
                        "input",
                        {"className":"wpcf7-form-control wpcf7-date wpcf7-validates-as-required wpcf7-validates-as-date form-control my-3 input_style","aria-required":"true","aria-invalid":"false","placeholder":"NGÀY / THÁNG / NĂM","defaultValue":"","type":"date","name":"date_info"}
                      )
                    )
                  )
                ),
                h(
                  "div",
                  {"className":"col-sm-5"},
                  h(
                    "p",
                    null,
                    h(
                      "span",
                      {"className":"wpcf7-form-control-wrap","data-name":"time_info"},
                      h(
                        "input",
                        {"size":"40","maxLength":"400","className":"wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control my-3 input_style","aria-required":"true","aria-invalid":"false","placeholder":"THỜI GIAN","defaultValue":"","type":"text","name":"time_info"}
                      )
                    )
                  )
                )
              ),
              h(
                "div",
                {"className":"text-center"},
                h(
                  "p",
                  null,
                  h(
                    "input",
                    {"className":"wpcf7-form-control wpcf7-submit has-spinner btn btn-style-site","type":"submit","defaultValue":"Đặt bàn"}
                  )
                )
              ),
              h(
                "div",
                {"className":"wpcf7-response-output","aria-hidden":"true"}
              )
            )
          )
        ),
        h(
          "div",
          {"className":"footer_info"},
          h(
            "div",
            {"className":"row margin-0"},
            h(
              "div",
              {"className":"col-md-3 text-center padding-0 order-md-2"},
              " ",
              h(
                "a",
                {"href":"/"},
                h(
                  "figure",
                  {"className":"logo_footer"},
                  " ",
                  h(
                    "img",
                    {"src":"/apps/uploads/2018/09/logo.png","className":"img-fluid","alt":""}
                  )
                ),
                " "
              )
            ),
            h(
              "div",
              {"className":"col-12 col-md padding-0 order-1"},
              h(
                "div",
                {"className":"title_gray"},
                " CÔNG TY TRÁCH NHIỆM HỮU HẠN ĐẬU HOMEMADE"
              ),
              " ",
              h(
                "span",
                null,
                "*****"
              ),
              h(
                "p",
                null,
                h(
                  "span",
                  null,
                  "Địa chỉ:"
                ),
                " 91 Xuân Thuỷ, phường Thảo Điền, quận 2, TP. Hồ Chí Minh"
              ),
              h(
                "p",
                null,
                h(
                  "span",
                  null,
                  "Điện thoại:"
                ),
                " 0938088284"
              ),
              h(
                "p",
                null,
                h(
                  "span",
                  null,
                  "Email:"
                ),
                " info@dauhomemade.com"
              ),
              h(
                "p",
                null,
                h(
                  "span",
                  null,
                  "Số chứng nhận đăng ký kinh doanh:"
                ),
                " 0314520024"
              ),
              h(
                "p",
                null,
                h(
                  "span",
                  null,
                  "Ngày cấp:"
                ),
                " 17/07/2017"
              ),
              h(
                "p",
                null,
                h(
                  "span",
                  null,
                  "Nơi cấp:"
                ),
                " Sở kế hoạch & đầu tư TP.Hồ Chí Minh"
              )
            ),
            h(
              "div",
              {"className":"col-12 col-md padding-0 order-3"},
              h(
                "div",
                {"className":"title_gray"},
                " site map"
              ),
              " ",
              h(
                "span",
                null,
                "*****"
              ),
              h(
                "ul",
                {"id":"menu-menu-footer","className":"list-unstyled menu_ft"},
                h(
                  "li",
                  {"id":"menu-item-273","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-home current-menu-item page_item page-item-6 current_page_item menu-item-273"},
                  h(
                    "a",
                    {"href":"/","aria-current":"page"},
                    "Trang chủ"
                  )
                ),
                h(
                  "li",
                  {"id":"menu-item-274","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-274"},
                  h(
                    "a",
                    {"href":"/cua-hang/"},
                    "Cửa hàng"
                  )
                ),
                h(
                  "li",
                  {"id":"menu-item-269","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-269"},
                  h(
                    "a",
                    {"href":"/mua-roi-nuoc/"},
                    "Múa rối nước"
                  )
                ),
                h(
                  "li",
                  {"id":"menu-item-268","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-268"},
                  h(
                    "a",
                    {"href":"/menu/"},
                    "Menu"
                  )
                ),
                h(
                  "li",
                  {"id":"menu-item-275","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-275"},
                  h(
                    "a",
                    {"href":"/tuyen-dung/"},
                    "Tuyển dụng"
                  )
                ),
                h(
                  "li",
                  {"id":"menu-item-272","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-272"},
                  h(
                    "a",
                    {"href":"/tin-tuc/"},
                    "Tin tức – sự kiện"
                  )
                ),
                h(
                  "li",
                  {"id":"menu-item-1117","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-1117"},
                  h(
                    "a",
                    {"href":"/chinh-sach-bao-ve-khach-hang/"},
                    "Chính sách bảo vệ khách hàng"
                  )
                ),
                h(
                  "li",
                  {"id":"menu-item-960","className":"menu-item menu-item-type-post_type menu-item-object-page menu-item-960"},
                  h(
                    "a",
                    {"href":"/chinh-sach-doi-tra/"},
                    "Chính sách đổi trả"
                  )
                )
              ),
              h(
                "div",
                {"className":"row margin-0"},
                h(
                  "div",
                  {"className":"col-md-6 padding-0"},
                  h(
                    "div",
                    {"className":"title_gray"},
                    " Liên kết với"
                  )
                ),
                h(
                  "div",
                  {"className":"col-md-6 padding-0"},
                  h(
                    "ul",
                    {"className":"list-inline social"},
                    h(
                      "li",
                      {"className":"list-inline-item"},
                      h(
                        "a",
                        {"href":"https://www.facebook.com/BunDauMamTomDauHomemade"},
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
                        {"href":"https://www.youtube.com/channel/UCkWJsDes9HksyaD65sKZbOw/featured"},
                        h(
                          "i",
                          {"className":"fa fa-youtube-play","aria-hidden":"true"}
                        )
                      )
                    ),
                    h(
                      "li",
                      {"className":"list-inline-item"},
                      h(
                        "a",
                        {"href":"http://twitter.com/"},
                        h(
                          "i",
                          {"className":"fa fa-twitter","aria-hidden":"true"}
                        )
                      )
                    )
                  )
                ),
                h(
                  "div",
                  {"className":"col-md-12 px-0"},
                  " ",
                  h(
                    "a",
                    {"href":"http://online.gov.vn/HomePage/CustomWebsiteDisplay.aspx?DocId=52613"},
                    h(
                      "img",
                      {"src":"/apps/uploads/2019/04/dathongbao.png","className":"img-fluid","style":{"borderRadius":"10px","maxHeight":"60px"}}
                    )
                  )
                )
              )
            )
          )
        )
      ),
      h(
        "div",
        {"className":"copyright"},
        h(
          "div",
          {"className":"container"},
          h(
            "div",
            {"className":"row"},
            h(
              "div",
              {"className":"col-md-6"},
              " Copyright © 2018 Dauhomemade.com. All right reserved"
            ),
            h(
              "div",
              {"className":"col-md-6 web-by"},
              " Website by ",
              h(
                "a",
                {"target":"_blank","href":"https://commacreative.vn"},
                "Comma"
              )
            )
          )
        )
      )
    );
}

export function SiteOverlays() {
  return h(
    Fragment,
    null,
    h(
      "div",
      {"className":"menu_fixed_right"},
      h(
        "ul",
        {"className":"list-unstyled menu_right"},
        h(
          "li",
          {"className":"order_cta"},
          h(
            "a",
            {"href":"javascript:;","data-toggle":"modal","data-target":"#order_form"},
            h(
              "img",
              {"src":"/apps/themes/bundau/img/order.png","alt":""}
            )
          )
        ),
        h(
          "li",
          {"className":"cart_mini"},
          h(
            "a",
            {"href":"javascript:;"},
            h(
              "img",
              {"src":"/apps/themes/bundau/img/bag.png","alt":""}
            )
          ),
          h(
            "div",
            {"className":"number_item"},
            " 0"
          )
        )
      ),
      h(
        "div",
        {"className":"cart_info"},
        h(
          "h3",
          {"className":"title_red"},
          "Giỏ hàng ",
          h(
            "span",
            {"className":"pull-right"},
            "(0 món)"
          )
        ),
        h(
          "p",
          {"className":"woocommerce-mini-cart__empty-message"},
          "No products in the cart."
        )
      )
    ),
    h(
      "div",
      {"className":"bg_site"}
    ),
    h(
      "div",
      {"className":"bg_dirty"}
    ),
    h(
      "div",
      {"className":"texture"}
    ),
    h(
      "div",
      {"className":"modal fade","id":"order_form","tabIndex":"-1","role":"dialog","aria-labelledby":"exampleModalLabel","aria-hidden":"true"},
      h(
        "div",
        {"className":"modal-dialog","role":"document"},
        h(
          "div",
          {"className":"modal-content"},
          h(
            "div",
            {"className":"modal-body"},
            " ",
            h(
              "button",
              {"type":"button","className":"close","data-dismiss":"modal","aria-label":"Close"},
              " ",
              h(
                "span",
                {"aria-hidden":"true"},
                "×"
              ),
              " "
            ),
            h(
              "div",
              {"className":"order_form"},
              h(
                "div",
                {"className":"title_light text-center"},
                " ĐẶT BÀN NGAY!"
              ),
              h(
                "div",
                {"className":"wpcf7 no-js","id":"wpcf7-f383-o2","lang":"vi","dir":"ltr","data-wpcf7-id":"383"},
                h(
                  "div",
                  {"className":"screen-reader-response"},
                  h(
                    "p",
                    {"role":"status","aria-live":"polite","aria-atomic":"true"}
                  ),
                  h(
                    "ul",
                    null
                  )
                ),
                h(
                  "form",
                  {"action":"/#wpcf7-f383-o2","method":"post","className":"wpcf7-form init","aria-label":"Contact form","noValidate":true,"data-status":"init"},
                  h(
                    "fieldset",
                    {"className":"hidden-fields-container"},
                    h(
                      "input",
                      {"type":"hidden","name":"_wpcf7","defaultValue":"383"}
                    ),
                    h(
                      "input",
                      {"type":"hidden","name":"_wpcf7_version","defaultValue":"6.1.2"}
                    ),
                    h(
                      "input",
                      {"type":"hidden","name":"_wpcf7_locale","defaultValue":"vi"}
                    ),
                    h(
                      "input",
                      {"type":"hidden","name":"_wpcf7_unit_tag","defaultValue":"wpcf7-f383-o2"}
                    ),
                    h(
                      "input",
                      {"type":"hidden","name":"_wpcf7_container_post","defaultValue":"0"}
                    ),
                    h(
                      "input",
                      {"type":"hidden","name":"_wpcf7_posted_data_hash","defaultValue":""}
                    )
                  ),
                  h(
                    "div",
                    {"className":"row"},
                    h(
                      "div",
                      {"className":"col-sm-6"},
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {"className":"wpcf7-form-control-wrap","data-name":"full_name"},
                          h(
                            "input",
                            {"size":"40","maxLength":"400","className":"wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style","aria-required":"true","aria-invalid":"false","placeholder":"Họ và tên","defaultValue":"","type":"text","name":"full_name"}
                          )
                        )
                      )
                    ),
                    h(
                      "div",
                      {"className":"col-sm-6"},
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {"className":"wpcf7-form-control-wrap","data-name":"phone_number"},
                          h(
                            "input",
                            {"size":"40","maxLength":"400","className":"wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style","aria-required":"true","aria-invalid":"false","placeholder":"Số điện thoại","defaultValue":"","type":"text","name":"phone_number"}
                          )
                        )
                      )
                    ),
                    h(
                      "div",
                      {"className":"col-sm-8"},
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {"className":"wpcf7-form-control-wrap","data-name":"branch"},
                          h(
                            "select",
                            {"className":"wpcf7-form-control wpcf7-select wpcf7-validates-as-required form-control input_style","aria-required":"true","aria-invalid":"false","name":"branch"},
                            h(
                              "option",
                              {"value":"CHI NHÁNH NGUYỄN TRƯỜNG TỘ"},
                              "CHI NHÁNH NGUYỄN TRƯỜNG TỘ"
                            ),
                            h(
                              "option",
                              {"value":"CHI NHÁNH QUỐC HƯƠNG"},
                              "CHI NHÁNH QUỐC HƯƠNG"
                            ),
                            h(
                              "option",
                              {"value":"CHI NHÁNH NGUYỄN VĂN TRÁNG"},
                              "CHI NHÁNH NGUYỄN VĂN TRÁNG"
                            ),
                            h(
                              "option",
                              {"value":"CHI NHÁNH PHAN XÍCH LONG"},
                              "CHI NHÁNH PHAN XÍCH LONG"
                            ),
                            h(
                              "option",
                              {"value":"CHI NHÁNH HỒNG HÀ"},
                              "CHI NHÁNH HỒNG HÀ"
                            ),
                            h(
                              "option",
                              {"value":"CHI NHÁNH NGUYỄN GIA TRÍ"},
                              "CHI NHÁNH NGUYỄN GIA TRÍ"
                            ),
                            h(
                              "option",
                              {"value":"CHI NHÁNH ĐỒNG ĐEN"},
                              "CHI NHÁNH ĐỒNG ĐEN"
                            ),
                            h(
                              "option",
                              {"value":"CHI NHÁNH PHÚ MỸ HƯNG"},
                              "CHI NHÁNH PHÚ MỸ HƯNG"
                            )
                          )
                        )
                      )
                    ),
                    h(
                      "div",
                      {"className":"col-sm-4"},
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {"className":"wpcf7-form-control-wrap","data-name":"person_num"},
                          h(
                            "select",
                            {"className":"wpcf7-form-control wpcf7-select form-control input_style","aria-invalid":"false","name":"person_num"},
                            h(
                              "option",
                              {"value":"1 NGƯỜI"},
                              "1 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"2 NGƯỜI"},
                              "2 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"3 NGƯỜI"},
                              "3 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"4 NGƯỜI"},
                              "4 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"5 NGƯỜI"},
                              "5 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"6 NGƯỜI"},
                              "6 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"7 NGƯỜI"},
                              "7 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"8 NGƯỜI"},
                              "8 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"9 NGƯỜI"},
                              "9 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"10 NGƯỜI"},
                              "10 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"10 NGƯỜI TRỞ LÊN"},
                              "10 NGƯỜI TRỞ LÊN"
                            )
                          )
                        )
                      )
                    ),
                    h(
                      "div",
                      {"className":"col-sm-6"},
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {"className":"wpcf7-form-control-wrap","data-name":"date_info"},
                          h(
                            "input",
                            {"className":"wpcf7-form-control wpcf7-date wpcf7-validates-as-required wpcf7-validates-as-date form-control input_style","aria-required":"true","aria-invalid":"false","placeholder":"NGÀY / THÁNG / NĂM","defaultValue":"","type":"date","name":"date_info"}
                          )
                        )
                      )
                    ),
                    h(
                      "div",
                      {"className":"col-sm-6"},
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {"className":"wpcf7-form-control-wrap","data-name":"time_info"},
                          h(
                            "input",
                            {"size":"40","maxLength":"400","className":"wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style","aria-required":"true","aria-invalid":"false","placeholder":"THỜI GIAN","defaultValue":"","type":"text","name":"time_info"}
                          )
                        )
                      )
                    )
                  ),
                  h(
                    "div",
                    {"className":"text-center"},
                    h(
                      "p",
                      null,
                      h(
                        "input",
                        {"className":"wpcf7-form-control wpcf7-submit has-spinner btn btn-style-site","type":"submit","defaultValue":"Đặt bàn"}
                      )
                    )
                  ),
                  h(
                    "div",
                    {"className":"wpcf7-response-output","aria-hidden":"true"}
                  )
                )
              )
            )
          )
        )
      )
    ),
    h(
      "div",
      {"className":"modal fade","id":"book_now","tabIndex":"-1","role":"dialog","aria-labelledby":"exampleModalLabel","aria-hidden":"true"},
      h(
        "div",
        {"className":"modal-dialog","role":"document"},
        h(
          "div",
          {"className":"modal-content"},
          h(
            "div",
            {"className":"modal-body"},
            " ",
            h(
              "button",
              {"type":"button","className":"close","data-dismiss":"modal","aria-label":"Close"},
              " ",
              h(
                "span",
                {"aria-hidden":"true"},
                "×"
              ),
              " "
            ),
            h(
              "div",
              {"className":"order_form"},
              h(
                "div",
                {"className":"title_light text-center"},
                " CÙNG TRẢI NGHIỆM ",
                h(
                  "span",
                  null,
                  "NGHỆ THUẬT DÂN GIAN"
                )
              ),
              h(
                "div",
                {"className":"wpcf7 no-js","id":"wpcf7-f413-o3","lang":"vi","dir":"ltr","data-wpcf7-id":"413"},
                h(
                  "div",
                  {"className":"screen-reader-response"},
                  h(
                    "p",
                    {"role":"status","aria-live":"polite","aria-atomic":"true"}
                  ),
                  h(
                    "ul",
                    null
                  )
                ),
                h(
                  "form",
                  {"action":"/#wpcf7-f413-o3","method":"post","className":"wpcf7-form init","aria-label":"Contact form","noValidate":true,"data-status":"init"},
                  h(
                    "fieldset",
                    {"className":"hidden-fields-container"},
                    h(
                      "input",
                      {"type":"hidden","name":"_wpcf7","defaultValue":"413"}
                    ),
                    h(
                      "input",
                      {"type":"hidden","name":"_wpcf7_version","defaultValue":"6.1.2"}
                    ),
                    h(
                      "input",
                      {"type":"hidden","name":"_wpcf7_locale","defaultValue":"vi"}
                    ),
                    h(
                      "input",
                      {"type":"hidden","name":"_wpcf7_unit_tag","defaultValue":"wpcf7-f413-o3"}
                    ),
                    h(
                      "input",
                      {"type":"hidden","name":"_wpcf7_container_post","defaultValue":"0"}
                    ),
                    h(
                      "input",
                      {"type":"hidden","name":"_wpcf7_posted_data_hash","defaultValue":""}
                    )
                  ),
                  h(
                    "div",
                    {"className":"row"},
                    h(
                      "div",
                      {"className":"col-sm-6"},
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {"className":"wpcf7-form-control-wrap","data-name":"name_customer"},
                          h(
                            "input",
                            {"size":"40","maxLength":"400","className":"wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style","aria-required":"true","aria-invalid":"false","placeholder":"Họ và tên","defaultValue":"","type":"text","name":"name_customer"}
                          )
                        )
                      )
                    ),
                    h(
                      "div",
                      {"className":"col-sm-6"},
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {"className":"wpcf7-form-control-wrap","data-name":"phone_number"},
                          h(
                            "input",
                            {"size":"40","maxLength":"400","className":"wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style","aria-required":"true","aria-invalid":"false","placeholder":"Số điện thoại","defaultValue":"","type":"text","name":"phone_number"}
                          )
                        )
                      )
                    ),
                    h(
                      "div",
                      {"className":"w-100"}
                    ),
                    h(
                      "div",
                      {"className":"col-sm-4"},
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {"className":"wpcf7-form-control-wrap","data-name":"person_num"},
                          h(
                            "select",
                            {"className":"wpcf7-form-control wpcf7-select form-control input_style","aria-invalid":"false","name":"person_num"},
                            h(
                              "option",
                              {"value":"1 NGƯỜI"},
                              "1 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"2 NGƯỜI"},
                              "2 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"3 NGƯỜI"},
                              "3 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"4 NGƯỜI"},
                              "4 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"5 NGƯỜI"},
                              "5 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"6 NGƯỜI"},
                              "6 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"7 NGƯỜI"},
                              "7 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"8 NGƯỜI"},
                              "8 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"9 NGƯỜI"},
                              "9 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"10 NGƯỜI"},
                              "10 NGƯỜI"
                            ),
                            h(
                              "option",
                              {"value":"10 NGƯỜI TRỞ LÊN"},
                              "10 NGƯỜI TRỞ LÊN"
                            )
                          )
                        )
                      )
                    ),
                    h(
                      "div",
                      {"className":"col-sm-4"},
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {"className":"wpcf7-form-control-wrap","data-name":"date_info"},
                          h(
                            "input",
                            {"className":"wpcf7-form-control wpcf7-date wpcf7-validates-as-required wpcf7-validates-as-date form-control input_style","aria-required":"true","aria-invalid":"false","placeholder":"NGÀY / THÁNG / NĂM","defaultValue":"","type":"date","name":"date_info"}
                          )
                        )
                      )
                    ),
                    h(
                      "div",
                      {"className":"col-sm-4"},
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {"className":"wpcf7-form-control-wrap","data-name":"branch"},
                          h(
                            "select",
                            {"className":"wpcf7-form-control wpcf7-select wpcf7-validates-as-required form-control input_style","aria-required":"true","aria-invalid":"false","name":"branch"},
                            h(
                              "option",
                              {"value":"CHI NHÁNH NGUYỄN VĂN TRÁNG"},
                              "CHI NHÁNH NGUYỄN VĂN TRÁNG"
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
                      "p",
                      null,
                      h(
                        "input",
                        {"className":"wpcf7-form-control wpcf7-submit has-spinner btn btn-style-site","type":"submit","defaultValue":"Gửi ngay"}
                      )
                    )
                  ),
                  h(
                    "div",
                    {"className":"wpcf7-response-output","aria-hidden":"true"}
                  )
                )
              )
            )
          )
        )
      )
    ),
    h(
      "div",
      {"className":"james__cta"},
      h(
        "ul",
        null,
        h(
          "li",
          null,
          h(
            "a",
            {"href":"tel:02862885577"},
            h(
              "img",
              {"src":"/apps/themes/bundau/images/messenger.svg","alt":""}
            )
          )
        ),
        h(
          "li",
          null,
          h(
            "a",
            {"href":"https://m.me/524859060858305","target":"_blank"},
            h(
              "img",
              {"src":"/apps/themes/bundau/images/hotline.svg","alt":""}
            )
          )
        )
      )
    )
  );
}
