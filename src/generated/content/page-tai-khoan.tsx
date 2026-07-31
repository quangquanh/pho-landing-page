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
          {"className":"row justify-content-center"},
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
                      {"href":"#"},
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
                      {"className":"share-social","href":"http://www.facebook.com/sharer.php?u=/tai-khoan/","target":"_blank"},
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
          )
        )
      )
    )
  );
}
