// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import { createElement, Fragment, type ElementType, type ReactNode } from "react";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

export default function CuaHangContent() {
  return h(
    Fragment,
    null,
    h(
      "div",
      {"className":"content_site store_site"},
      h(
        "div",
        {"className":"container"},
        h(
          "div",
          {"className":"row"},
          h(
            "div",
            {"className":"col-sm-5"},
            h(
              "div",
              {"className":"border_gray list_point_store"},
              h(
                "div",
                {"className":"title_red"},
                " Cửa hàng ",
                h(
                  "br",
                  null
                ),
                " đậu homemade"
              ),
              h(
                "div",
                {"className":"inner_content"},
                h(
                  "ul",
                  {"className":"list-unstyled"},
                  h(
                    "li",
                    {"className":"clickshowmap"},
                    h(
                      "div",
                      {"className":"item","data-location":"<img src=''><div class='title_light text-center'>CHI NHÁNH NGUYỄN GIA TRÍ</div>|| || || 1"},
                      " ",
                      h(
                        "a",
                        {"id":"1","href":"javascript:;"},
                        " ",
                        h(
                          "span",
                          {"className":"title_gray"},
                          "CHI NHÁNH NGUYỄN GIA TRÍ"
                        ),
                        " "
                      ),
                      h(
                        "p",
                        null,
                        "Địa chỉ: 213 Nguyễn Gia Trí, phường Thạnh Mỹ Tây, TP.HCM"
                      ),
                      h(
                        "p",
                        null,
                        "Điện thoại: 0901.088.284"
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"clickshowmap"},
                    h(
                      "div",
                      {"className":"item","data-location":"<img src='/apps/uploads/2020/12/Copy-of-IMG_0580-17-400x270.jpg'><div class='title_light text-center'>CHI NHÁNH PHÚ MỸ HƯNG</div>|| || || 2"},
                      " ",
                      h(
                        "a",
                        {"id":"2","href":"javascript:;"},
                        " ",
                        h(
                          "span",
                          {"className":"title_gray"},
                          "CHI NHÁNH PHÚ MỸ HƯNG"
                        ),
                        " "
                      ),
                      h(
                        "p",
                        null,
                        "Địa chỉ: Shop S75-1 Sky Garden 3 -R1-3, Số 24 Phạm Văn Nghị, phường Tân Hưng, TP HCM"
                      ),
                      h(
                        "p",
                        null,
                        "Điện thoại: 0939.708.486"
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"clickshowmap"},
                    h(
                      "div",
                      {"className":"item","data-location":"<img src='/apps/uploads/2020/12/Copy-of-IMG_0580-17-400x270.jpg'><div class='title_light text-center'>CHI NHÁNH QUỐC HƯƠNG</div>|| || || 3"},
                      " ",
                      h(
                        "a",
                        {"id":"3","href":"javascript:;"},
                        " ",
                        h(
                          "span",
                          {"className":"title_gray"},
                          "CHI NHÁNH QUỐC HƯƠNG"
                        ),
                        " "
                      ),
                      h(
                        "p",
                        null,
                        "Địa chỉ: 14R Quốc Hương, phường An Khánh, TP.HCM"
                      ),
                      h(
                        "p",
                        null,
                        "Điện thoại: 0937888284"
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"clickshowmap"},
                    h(
                      "div",
                      {"className":"item","data-location":"<img src='/apps/uploads/2019/11/9562C2A1-0B57-4AFB-8DE9-BB59113B7CB3-400x270.jpeg'><div class='title_light text-center'>CHI NHÁNH ĐỒNG ĐEN</div>|| 10.786847|| 106.643531|| 4"},
                      " ",
                      h(
                        "a",
                        {"id":"4","href":"javascript:;"},
                        " ",
                        h(
                          "span",
                          {"className":"title_gray"},
                          "CHI NHÁNH ĐỒNG ĐEN"
                        ),
                        " "
                      ),
                      h(
                        "p",
                        null,
                        "Địa chỉ: 241 Đồng Đen, phường Bảy Hiền, TP.HCM"
                      ),
                      h(
                        "p",
                        null,
                        "Điện thoại: +84 932 488 284"
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"clickshowmap"},
                    h(
                      "div",
                      {"className":"item","data-location":"<img src='/apps/uploads/2018/10/IMG_9943-400x270.jpg'><div class='title_light text-center'>CHI NHÁNH NGUYỄN TRƯỜNG TỘ</div>|| 10.7640249|| 106.7043575|| 5"},
                      " ",
                      h(
                        "a",
                        {"id":"5","href":"javascript:;"},
                        " ",
                        h(
                          "span",
                          {"className":"title_gray"},
                          "CHI NHÁNH NGUYỄN TRƯỜNG TỘ"
                        ),
                        " "
                      ),
                      h(
                        "p",
                        null,
                        "Địa chỉ: 42 Nguyễn Trường Tộ, phường Xóm Chiếu, TP.HCM"
                      ),
                      h(
                        "p",
                        null,
                        "Điện thoại: +84931 08 82 84"
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"clickshowmap"},
                    h(
                      "div",
                      {"className":"item","data-location":"<img src='/apps/uploads/2018/10/dsc2049-2088-400x270.jpg'><div class='title_light text-center'>CHI NHÁNH NGUYỄN VĂN TRÁNG</div>|| 10.769730|| 106.692650|| 6"},
                      " ",
                      h(
                        "a",
                        {"id":"6","href":"javascript:;"},
                        " ",
                        h(
                          "span",
                          {"className":"title_gray"},
                          "CHI NHÁNH NGUYỄN VĂN TRÁNG"
                        ),
                        " "
                      ),
                      h(
                        "p",
                        null,
                        "Địa chỉ: 01 Nguyễn Văn Tráng, phường Bến Thành, TP.HCM"
                      ),
                      h(
                        "p",
                        null,
                        "Điện thoại: +84939 88 82 84"
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"clickshowmap"},
                    h(
                      "div",
                      {"className":"item","data-location":"<img src='/apps/uploads/2018/10/dsc0023-2403-400x270.jpg'><div class='title_light text-center'>CHI NHÁNH PHAN XÍCH LONG</div>|| 10.7967425|| 106.6908972|| 7"},
                      " ",
                      h(
                        "a",
                        {"id":"7","href":"javascript:;"},
                        " ",
                        h(
                          "span",
                          {"className":"title_gray"},
                          "CHI NHÁNH PHAN XÍCH LONG"
                        ),
                        " "
                      ),
                      h(
                        "p",
                        null,
                        "Địa chỉ: 25 Phan Xích Long, phường Gia Định, TP.HCM"
                      ),
                      h(
                        "p",
                        null,
                        "Điện thoại: +84938 88 82 84"
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"clickshowmap"},
                    h(
                      "div",
                      {"className":"item","data-location":"<img src='/apps/uploads/2018/10/dsc0452-3483-400x270.jpg'><div class='title_light text-center'>CHI NHÁNH HỒNG HÀ</div>|| 10.8132619|| 106.6665338|| 8"},
                      " ",
                      h(
                        "a",
                        {"id":"8","href":"javascript:;"},
                        " ",
                        h(
                          "span",
                          {"className":"title_gray"},
                          "CHI NHÁNH HỒNG HÀ"
                        ),
                        " "
                      ),
                      h(
                        "p",
                        null,
                        "Địa chỉ: 06 Hồng Hà, phường Tân Sơn Hòa, TP.HCM (đối diện sân bay Tân Sơn Nhất)."
                      ),
                      h(
                        "p",
                        null,
                        "Điện thoại: +84938 08 82 84"
                      )
                    )
                  )
                )
              )
            )
          ),
          h(
            "div",
            {"className":"col-sm-7"},
            h(
              "div",
              {"id":"map"}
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
                {"className":"wpcf7 no-js","id":"wpcf7-f383-o1","lang":"vi","dir":"ltr","data-wpcf7-id":"383"},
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
                  {"action":"/cua-hang/#wpcf7-f383-o1","method":"post","className":"wpcf7-form init","aria-label":"Contact form","noValidate":true,"data-status":"init"},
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
                      {"type":"hidden","name":"_wpcf7_unit_tag","defaultValue":"wpcf7-f383-o1"}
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
    )
  );
}
