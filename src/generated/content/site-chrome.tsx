// File được tạo tự động từ snapshot bằng npm run generate:tsx.
// SiteHeader đã được viết lại tay theo bản thiết kế "Thời báo Bún Quê Cô Nga"
// (mẫu Design11) nên không còn khớp 1-1 với snapshot gốc; generate:tsx sẽ
// ghi đè phần này nếu chạy lại — xem README trước khi chạy lại script đó.
import {
  createElement,
  Fragment,
  type ElementType,
  type ReactNode,
} from "react";
import Link from "next/link";
import {
  IconCalendar,
  IconClock,
  IconHat,
  IconNote,
  IconPhone,
  IconPin,
  IconUser,
  IconUsers,
} from "@/components/site/thoi-bao-icons";
import { t, type Locale } from "@/src/i18n/dictionary";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

function withLocale(locale: Locale, path: string) {
  if (locale === "vi") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

function primaryNavLinks(locale: Locale) {
  return [
    ["/", t(locale, "navHome")],
    ["/menu/", t(locale, "navMenu")],
    ["/mua-roi-nuoc/", t(locale, "navAbout")],
    ["/tin-tuc/", t(locale, "navNews")],
    ["/cua-hang/", t(locale, "navContact")],
  ] as const;
}

export function SiteHeader({ locale = "vi" }: { locale?: Locale }) {
  return (
    <header id="header_site">
      <div className="container">
        <div className="tb-topbar">
          <div className="tb-topbar-issue">SỐ 001/2026</div>
          <div className="tb-topbar-date">{t(locale, "issueDate")}</div>
          <ul className="language_box" style={{ margin: 0, padding: 0 }}>
            <li className={locale === "vi" ? "current-lang" : undefined}>
              <Link href="/">Tiếng Việt</Link>
            </li>
            <li className={locale === "en" ? "current-lang" : undefined}>
              <Link href="/en">English</Link>
            </li>
          </ul>
        </div>

        <div className="row align-items-center">
          <div className="col-md-8">
            <div className="tb-logo-row">
              <Link href={withLocale(locale, "/")}>
                <img src="/apps/uploads/2018/09/logo.png" alt="Bún Quê Cô Nga" />
              </Link>
              <div>
                <div className="title_line_top" style={{ fontSize: 18 }}>
                  {" "}
                  {t(locale, "thoiBao")}
                </div>
                <div className="tb-logo-title">BÚN QUÊ CÔ NGA</div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="tb-office">
              <div className="tb-office-label">{t(locale, "officeLabel")}</div>
              <div>
                <span>{t(locale, "addressLabel")}</span> {t(locale, "officeAddress")}
              </div>
              <div>
                <span>{t(locale, "phoneLabel")}</span> 0945.753.168
              </div>
              <div>
                <span>{t(locale, "hoursLabel")}</span> {t(locale, "hoursValue")}
              </div>
            </div>
          </div>
        </div>

        <nav className="tb-navbar">
          <ul>
            {primaryNavLinks(locale).map(([href, label]) => (
              <li key={href}>
                <Link href={withLocale(locale, href)}>{label}</Link>
              </li>
            ))}
          </ul>
          <div className="tb-navbar-actions">
            <Link className="tb-cart-link" href={withLocale(locale, "/gio-hang")}>
              <span aria-hidden="true">🧺</span>
              <span className="number_item">0</span>
              {t(locale, "cartLabel")}
            </Link>
            <button
              type="button"
              className="tb-book-btn"
              data-toggle="modal"
              data-target="#order_form"
            >
              {t(locale, "bookBtn")}
            </button>
          </div>
        </nav>

        <div className="slogan_site text-center">
          {" "}
          {t(locale, "tagline")}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ locale = "vi" }: { locale?: Locale }) {
  return h(
    "footer",
    { id: "footer_site" },
    h(
      "div",
      { className: "container" },
      h(
        "div",
        { className: "box_follow" },
        h(
          "div",
          { className: "tb-follow-kicker" },
          h(IconHat, { size: 26 }),
        ),
        h(
          "div",
          { className: "title_red text-center" },
          h("span", null, t(locale, "reserveKicker")),
        ),
        h(
          "div",
          {
            className: "wpcf7 no-js",
            id: "wpcf7-f382-o1",
            lang: "vi",
            dir: "ltr",
            "data-wpcf7-id": "382",
          },
          h(
            "div",
            { className: "screen-reader-response" },
            h("p", {
              role: "status",
              "aria-live": "polite",
              "aria-atomic": "true",
            }),
            h("ul", null),
          ),
          h(
            "form",
            {
              action: "/#wpcf7-f382-o1",
              method: "post",
              className: "wpcf7-form init",
              "aria-label": "Contact form",
              noValidate: true,
              "data-status": "init",
            },
            h(
              "fieldset",
              { className: "hidden-fields-container" },
              h("input", {
                type: "hidden",
                name: "_wpcf7",
                defaultValue: "382",
              }),
              h("input", {
                type: "hidden",
                name: "_wpcf7_version",
                defaultValue: "6.1.2",
              }),
              h("input", {
                type: "hidden",
                name: "_wpcf7_locale",
                defaultValue: "vi",
              }),
              h("input", {
                type: "hidden",
                name: "_wpcf7_unit_tag",
                defaultValue: "wpcf7-f382-o1",
              }),
              h("input", {
                type: "hidden",
                name: "_wpcf7_container_post",
                defaultValue: "0",
              }),
              h("input", {
                type: "hidden",
                name: "_wpcf7_posted_data_hash",
                defaultValue: "",
              }),
            ),
            h("p", null, t(locale, "reserveSubtitle")),
            h(
              "div",
              { className: "row justify-content-center" },
              h(
                "div",
                { className: "col-sm-5" },
                h(
                  "p",
                  null,
                  h(
                    "span",
                    {
                      className: "wpcf7-form-control-wrap tb-field-icon",
                      "data-name": "full_name",
                    },
                    h(IconUser, { size: 16 }),
                    h("input", {
                      size: "40",
                      maxLength: "400",
                      className:
                        "wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control my-3 input_style",
                      "aria-required": "true",
                      "aria-invalid": "false",
                      placeholder: t(locale, "fieldFullName"),
                      defaultValue: "",
                      type: "text",
                      name: "full_name",
                    }),
                  ),
                ),
              ),
              h(
                "div",
                { className: "col-sm-5" },
                h(
                  "p",
                  null,
                  h(
                    "span",
                    {
                      className: "wpcf7-form-control-wrap tb-field-icon",
                      "data-name": "phone_number",
                    },
                    h(IconPhone, { size: 16 }),
                    h("input", {
                      size: "40",
                      maxLength: "400",
                      className:
                        "wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control my-3 input_style",
                      "aria-required": "true",
                      "aria-invalid": "false",
                      placeholder: t(locale, "fieldPhone"),
                      defaultValue: "",
                      type: "text",
                      name: "phone_number",
                    }),
                  ),
                ),
              ),
              h(
                "div",
                { className: "col-sm-7" },
                h(
                  "p",
                  null,
                  h(
                    "span",
                    {
                      className: "wpcf7-form-control-wrap tb-field-icon",
                      "data-name": "branch",
                    },
                    h(IconPin, { size: 16 }),
                    h(
                      "select",
                      {
                        className:
                          "wpcf7-form-control wpcf7-select wpcf7-validates-as-required form-control my-3 input_style",
                        "aria-required": "true",
                        "aria-invalid": "false",
                        name: "branch",
                      },
                      h(
                        "option",
                        { value: "BÚN QUÊ CÔ NGA - BÀU CÁT 6" },
                        "BÚN QUÊ CÔ NGA - BÀU CÁT 6",
                      ),
                    ),
                  ),
                ),
              ),
              h(
                "div",
                { className: "col-sm-3" },
                h(
                  "p",
                  null,
                  h(
                    "span",
                    {
                      className: "wpcf7-form-control-wrap tb-field-icon",
                      "data-name": "person_num",
                    },
                    h(IconUsers, { size: 16 }),
                    h(
                      "select",
                      {
                        className:
                          "wpcf7-form-control wpcf7-select form-control my-3 input_style",
                        "aria-invalid": "false",
                        name: "person_num",
                      },
                      h("option", { value: `1 ${t(locale, "personCountSingular")}` }, `1 ${t(locale, "personCountSingular")}`),
                      h("option", { value: `2 ${t(locale, "personCount")}` }, `2 ${t(locale, "personCount")}`),
                      h("option", { value: `3 ${t(locale, "personCount")}` }, `3 ${t(locale, "personCount")}`),
                      h("option", { value: `4 ${t(locale, "personCount")}` }, `4 ${t(locale, "personCount")}`),
                      h("option", { value: `5 ${t(locale, "personCount")}` }, `5 ${t(locale, "personCount")}`),
                      h("option", { value: `6 ${t(locale, "personCount")}` }, `6 ${t(locale, "personCount")}`),
                      h("option", { value: `7 ${t(locale, "personCount")}` }, `7 ${t(locale, "personCount")}`),
                      h("option", { value: `8 ${t(locale, "personCount")}` }, `8 ${t(locale, "personCount")}`),
                      h("option", { value: `9 ${t(locale, "personCount")}` }, `9 ${t(locale, "personCount")}`),
                      h("option", { value: `10 ${t(locale, "personCount")}` }, `10 ${t(locale, "personCount")}`),
                      h(
                        "option",
                        { value: `${t(locale, "personCountPlus")}` },
                        `${t(locale, "personCountPlus")}`,
                      ),
                    ),
                  ),
                ),
              ),
              h(
                "div",
                { className: "col-sm-5" },
                h(
                  "p",
                  null,
                  h(
                    "span",
                    {
                      className: "wpcf7-form-control-wrap tb-field-icon",
                      "data-name": "date_info",
                    },
                    h(IconCalendar, { size: 16 }),
                    h("input", {
                      className:
                        "wpcf7-form-control wpcf7-date wpcf7-validates-as-required wpcf7-validates-as-date form-control my-3 input_style",
                      "aria-required": "true",
                      "aria-invalid": "false",
                      placeholder: t(locale, "fieldDate"),
                      defaultValue: "",
                      type: "date",
                      name: "date_info",
                    }),
                  ),
                ),
              ),
              h(
                "div",
                { className: "col-sm-5" },
                h(
                  "p",
                  null,
                  h(
                    "span",
                    {
                      className: "wpcf7-form-control-wrap tb-field-icon",
                      "data-name": "time_info",
                    },
                    h(IconClock, { size: 16 }),
                    h("input", {
                      size: "40",
                      maxLength: "400",
                      className:
                        "wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control my-3 input_style",
                      "aria-required": "true",
                      "aria-invalid": "false",
                      placeholder: t(locale, "fieldTime"),
                      defaultValue: "",
                      type: "text",
                      name: "time_info",
                    }),
                  ),
                ),
              ),
              h(
                "div",
                { className: "col-sm-10" },
                h(
                  "p",
                  null,
                  h(
                    "span",
                    {
                      className: "wpcf7-form-control-wrap tb-field-icon",
                      "data-name": "note",
                    },
                    h(IconNote, { size: 16 }),
                    h("textarea", {
                      className:
                        "wpcf7-form-control wpcf7-textarea form-control my-3 input_style",
                      "aria-invalid": "false",
                      placeholder: t(locale, "fieldNote"),
                      style: { height: 70, paddingTop: 10 },
                      name: "note",
                    }),
                  ),
                ),
              ),
            ),
            h(
              "div",
              { className: "text-center" },
              h(
                "p",
                null,
                h("input", {
                  className:
                    "wpcf7-form-control wpcf7-submit has-spinner btn btn-style-site",
                  type: "submit",
                  defaultValue: t(locale, "submitBook"),
                }),
              ),
            ),
            h("div", {
              className: "wpcf7-response-output",
              "aria-hidden": "true",
            }),
          ),
        ),
      ),
      h(
        "div",
        { className: "footer_info" },
        h(
          "div",
          { className: "row margin-0" },
          h(
            "div",
            { className: "col-md-3 text-center padding-0 order-md-2" },
            " ",
            h(
              "a",
              { href: withLocale(locale, "/") },
              h(
                "figure",
                { className: "logo_footer" },
                " ",
                h("img", {
                  src: "/apps/uploads/2018/09/logo.png",
                  className: "img-fluid",
                  alt: "",
                  width: "193px",
                }),
              ),
              " ",
            ),
          ),
          h(
            "div",
            { className: "col-12 col-md padding-0 order-1" },
            h(
              "div",
              { className: "title_gray" },
              " ",
              t(locale, "companyName"),
            ),
            " ",
            h("span", null, "*****"),
            h(
              "p",
              null,
              h("span", null, t(locale, "addressLabel")),
              " ",
              t(locale, "officeAddress"),
            ),
            h("p", null, h("span", null, t(locale, "phoneLabel")), " 0945.753.168"),
            h("p", null, h("span", null, t(locale, "emailLabel")), " info@dauhomemade.com"),
            h(
              "p",
              null,
              h("span", null, t(locale, "bizRegLabel")),
              " 0314520024",
            ),
            h("p", null, h("span", null, t(locale, "bizDateLabel")), " 17/07/2017"),
            h(
              "p",
              null,
              h("span", null, t(locale, "bizPlaceLabel")),
              " ",
              t(locale, "bizPlaceValue"),
            ),
          ),
          h(
            "div",
            { className: "col-12 col-md padding-0 order-3" },
            h("div", { className: "title_gray" }, " ", t(locale, "siteMapLabel")),
            " ",
            h("span", null, "*****"),
            h(
              "ul",
              { id: "menu-menu-footer", className: "list-unstyled menu_ft" },
              h(
                "li",
                {
                  id: "menu-item-273",
                  className:
                    "menu-item menu-item-type-post_type menu-item-object-page menu-item-home current-menu-item page_item page-item-6 current_page_item menu-item-273",
                },
                h(
                  "a",
                  { href: withLocale(locale, "/"), "aria-current": "page" },
                  t(locale, "navHome"),
                ),
              ),
              h(
                "li",
                {
                  id: "menu-item-274",
                  className:
                    "menu-item menu-item-type-post_type menu-item-object-page menu-item-274",
                },
                h("a", { href: withLocale(locale, "/cua-hang/") }, t(locale, "footerStores")),
              ),
              h(
                "li",
                {
                  id: "menu-item-269",
                  className:
                    "menu-item menu-item-type-post_type menu-item-object-page menu-item-269",
                },
                h(
                  "a",
                  { href: withLocale(locale, "/mua-roi-nuoc/") },
                  t(locale, "footerPuppet"),
                ),
              ),
              h(
                "li",
                {
                  id: "menu-item-268",
                  className:
                    "menu-item menu-item-type-post_type menu-item-object-page menu-item-268",
                },
                h("a", { href: withLocale(locale, "/menu/") }, t(locale, "navMenu")),
              ),
              h(
                "li",
                {
                  id: "menu-item-275",
                  className:
                    "menu-item menu-item-type-post_type menu-item-object-page menu-item-275",
                },
                h(
                  "a",
                  { href: withLocale(locale, "/tuyen-dung/") },
                  t(locale, "footerCareers"),
                ),
              ),
              h(
                "li",
                {
                  id: "menu-item-272",
                  className:
                    "menu-item menu-item-type-post_type menu-item-object-page menu-item-272",
                },
                h("a", { href: withLocale(locale, "/tin-tuc/") }, t(locale, "footerNews")),
              ),
              h(
                "li",
                {
                  id: "menu-item-1117",
                  className:
                    "menu-item menu-item-type-post_type menu-item-object-page menu-item-1117",
                },
                h(
                  "a",
                  { href: withLocale(locale, "/chinh-sach-bao-ve-khach-hang/") },
                  t(locale, "footerCustomerPolicy"),
                ),
              ),
              h(
                "li",
                {
                  id: "menu-item-960",
                  className:
                    "menu-item menu-item-type-post_type menu-item-object-page menu-item-960",
                },
                h(
                  "a",
                  { href: withLocale(locale, "/chinh-sach-doi-tra/") },
                  t(locale, "footerReturnPolicy"),
                ),
              ),
            ),
            h(
              "div",
              { className: "row margin-0" },
              h(
                "div",
                { className: "col-md-6 padding-0" },
                h("div", { className: "title_gray" }, " ", t(locale, "connectWith")),
              ),
              h(
                "div",
                { className: "col-md-6 padding-0" },
                h(
                  "ul",
                  { className: "list-inline social" },
                  h(
                    "li",
                    { className: "list-inline-item" },
                    h(
                      "a",
                      {
                        href: "https://www.facebook.com/BunDauMamTomDauHomemade",
                      },
                      h("i", {
                        className: "fa fa-facebook",
                        "aria-hidden": "true",
                      }),
                    ),
                  ),
                  h(
                    "li",
                    { className: "list-inline-item" },
                    h(
                      "a",
                      {
                        href: "https://www.youtube.com/channel/UCkWJsDes9HksyaD65sKZbOw/featured",
                      },
                      h("i", {
                        className: "fa fa-youtube-play",
                        "aria-hidden": "true",
                      }),
                    ),
                  ),
                  h(
                    "li",
                    { className: "list-inline-item" },
                    h(
                      "a",
                      { href: "http://twitter.com/" },
                      h("i", {
                        className: "fa fa-twitter",
                        "aria-hidden": "true",
                      }),
                    ),
                  ),
                ),
              ),
              h(
                "div",
                { className: "col-md-12 px-0" },
                " ",
                h(
                  "a",
                  {
                    href: "http://online.gov.vn/HomePage/CustomWebsiteDisplay.aspx?DocId=52613",
                  },
                  h("img", {
                    src: "/apps/uploads/2019/04/dathongbao.png",
                    className: "img-fluid",
                    style: { borderRadius: "10px", maxHeight: "60px" },
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
    h(
      "div",
      { className: "copyright" },
      h(
        "div",
        { className: "container" },
        h(
          "div",
          { className: "row" },
          h(
            "div",
            { className: "col-md-6" },
            " ",
            t(locale, "copyright"),
          ),
          h(
            "div",
            { className: "col-md-6 web-by" },
            " Website by ",
            h(
              "a",
              { target: "_blank", href: "https://commacreative.vn" },
              "Comma",
            ),
          ),
        ),
      ),
    ),
  );
}

export function SiteOverlays({ locale = "vi" }: { locale?: Locale }) {
  return h(
    Fragment,
    null,
    h(
      "div",
      { className: "menu_fixed_right" },
      h(
        "ul",
        { className: "list-unstyled menu_right" },
        h(
          "li",
          { className: "order_cta" },
          h(
            "a",
            {
              href: "#",
              "data-toggle": "modal",
              "data-target": "#order_form",
            },
            h("img", { src: "/apps/themes/bundau/img/order.png", alt: "" }),
          ),
        ),
        h(
          "li",
          { className: "cart_mini" },
          h(
            "a",
            { href: "#" },
            h("img", { src: "/apps/themes/bundau/img/bag.png", alt: "" }),
          ),
          h("div", { className: "number_item" }, " 0"),
        ),
      ),
      h(
        "div",
        { className: "cart_info" },
        h(
          "h3",
          { className: "title_red" },
          t(locale, "cartLabel"),
          " ",
          h("span", { className: "pull-right" }, locale === "vi" ? "(0 món)" : "(0 items)"),
        ),
        h(
          "p",
          { className: "woocommerce-mini-cart__empty-message" },
          "No products in the cart.",
        ),
      ),
    ),
    h("div", { className: "bg_site" }),
    h("div", { className: "bg_dirty" }),
    h("div", { className: "texture" }),
    h(
      "div",
      {
        className: "modal fade",
        id: "order_form",
        tabIndex: "-1",
        role: "dialog",
        "aria-labelledby": "exampleModalLabel",
        "aria-hidden": "true",
      },
      h(
        "div",
        { className: "modal-dialog", role: "document" },
        h(
          "div",
          { className: "modal-content" },
          h(
            "div",
            { className: "modal-body" },
            " ",
            h(
              "button",
              {
                type: "button",
                className: "close",
                "data-dismiss": "modal",
                "aria-label": "Close",
              },
              " ",
              h("span", { "aria-hidden": "true" }, "×"),
              " ",
            ),
            h(
              "div",
              { className: "order_form" },
              h(
                "div",
                { className: "title_light text-center" },
                " ",
                t(locale, "reserveKicker"),
                "!",
              ),
              h(
                "div",
                {
                  className: "wpcf7 no-js",
                  id: "wpcf7-f383-o2",
                  lang: "vi",
                  dir: "ltr",
                  "data-wpcf7-id": "383",
                },
                h(
                  "div",
                  { className: "screen-reader-response" },
                  h("p", {
                    role: "status",
                    "aria-live": "polite",
                    "aria-atomic": "true",
                  }),
                  h("ul", null),
                ),
                h(
                  "form",
                  {
                    action: "/#wpcf7-f383-o2",
                    method: "post",
                    className: "wpcf7-form init",
                    "aria-label": "Contact form",
                    noValidate: true,
                    "data-status": "init",
                  },
                  h(
                    "fieldset",
                    { className: "hidden-fields-container" },
                    h("input", {
                      type: "hidden",
                      name: "_wpcf7",
                      defaultValue: "383",
                    }),
                    h("input", {
                      type: "hidden",
                      name: "_wpcf7_version",
                      defaultValue: "6.1.2",
                    }),
                    h("input", {
                      type: "hidden",
                      name: "_wpcf7_locale",
                      defaultValue: "vi",
                    }),
                    h("input", {
                      type: "hidden",
                      name: "_wpcf7_unit_tag",
                      defaultValue: "wpcf7-f383-o2",
                    }),
                    h("input", {
                      type: "hidden",
                      name: "_wpcf7_container_post",
                      defaultValue: "0",
                    }),
                    h("input", {
                      type: "hidden",
                      name: "_wpcf7_posted_data_hash",
                      defaultValue: "",
                    }),
                  ),
                  h(
                    "div",
                    { className: "row" },
                    h(
                      "div",
                      { className: "col-sm-6" },
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {
                            className: "wpcf7-form-control-wrap",
                            "data-name": "full_name",
                          },
                          h("input", {
                            size: "40",
                            maxLength: "400",
                            className:
                              "wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style",
                            "aria-required": "true",
                            "aria-invalid": "false",
                            placeholder: t(locale, "fieldFullName"),
                            defaultValue: "",
                            type: "text",
                            name: "full_name",
                          }),
                        ),
                      ),
                    ),
                    h(
                      "div",
                      { className: "col-sm-6" },
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {
                            className: "wpcf7-form-control-wrap",
                            "data-name": "phone_number",
                          },
                          h("input", {
                            size: "40",
                            maxLength: "400",
                            className:
                              "wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style",
                            "aria-required": "true",
                            "aria-invalid": "false",
                            placeholder: t(locale, "fieldPhone"),
                            defaultValue: "",
                            type: "text",
                            name: "phone_number",
                          }),
                        ),
                      ),
                    ),
                    h(
                      "div",
                      { className: "col-sm-8" },
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {
                            className: "wpcf7-form-control-wrap",
                            "data-name": "branch",
                          },
                          h(
                            "select",
                            {
                              className:
                                "wpcf7-form-control wpcf7-select wpcf7-validates-as-required form-control input_style",
                              "aria-required": "true",
                              "aria-invalid": "false",
                              name: "branch",
                            },
                            h(
                              "option",
                              { value: "BÚN QUÊ CÔ NGA - BÀU CÁT 6" },
                              "BÚN QUÊ CÔ NGA - BÀU CÁT 6",
                            ),
                          ),
                        ),
                      ),
                    ),
                    h(
                      "div",
                      { className: "col-sm-4" },
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {
                            className: "wpcf7-form-control-wrap",
                            "data-name": "person_num",
                          },
                          h(
                            "select",
                            {
                              className:
                                "wpcf7-form-control wpcf7-select form-control input_style",
                              "aria-invalid": "false",
                              name: "person_num",
                            },
                            h("option", { value: `1 ${t(locale, "personCountSingular")}` }, `1 ${t(locale, "personCountSingular")}`),
                            h("option", { value: `2 ${t(locale, "personCount")}` }, `2 ${t(locale, "personCount")}`),
                            h("option", { value: `3 ${t(locale, "personCount")}` }, `3 ${t(locale, "personCount")}`),
                            h("option", { value: `4 ${t(locale, "personCount")}` }, `4 ${t(locale, "personCount")}`),
                            h("option", { value: `5 ${t(locale, "personCount")}` }, `5 ${t(locale, "personCount")}`),
                            h("option", { value: `6 ${t(locale, "personCount")}` }, `6 ${t(locale, "personCount")}`),
                            h("option", { value: `7 ${t(locale, "personCount")}` }, `7 ${t(locale, "personCount")}`),
                            h("option", { value: `8 ${t(locale, "personCount")}` }, `8 ${t(locale, "personCount")}`),
                            h("option", { value: `9 ${t(locale, "personCount")}` }, `9 ${t(locale, "personCount")}`),
                            h("option", { value: `10 ${t(locale, "personCount")}` }, `10 ${t(locale, "personCount")}`),
                            h(
                              "option",
                              { value: `${t(locale, "personCountPlus")}` },
                              `${t(locale, "personCountPlus")}`,
                            ),
                          ),
                        ),
                      ),
                    ),
                    h(
                      "div",
                      { className: "col-sm-6" },
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {
                            className: "wpcf7-form-control-wrap",
                            "data-name": "date_info",
                          },
                          h("input", {
                            className:
                              "wpcf7-form-control wpcf7-date wpcf7-validates-as-required wpcf7-validates-as-date form-control input_style",
                            "aria-required": "true",
                            "aria-invalid": "false",
                            placeholder: t(locale, "fieldDate"),
                            defaultValue: "",
                            type: "date",
                            name: "date_info",
                          }),
                        ),
                      ),
                    ),
                    h(
                      "div",
                      { className: "col-sm-6" },
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {
                            className: "wpcf7-form-control-wrap",
                            "data-name": "time_info",
                          },
                          h("input", {
                            size: "40",
                            maxLength: "400",
                            className:
                              "wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style",
                            "aria-required": "true",
                            "aria-invalid": "false",
                            placeholder: t(locale, "fieldTime"),
                            defaultValue: "",
                            type: "text",
                            name: "time_info",
                          }),
                        ),
                      ),
                    ),
                  ),
                  h(
                    "div",
                    { className: "text-center" },
                    h(
                      "p",
                      null,
                      h("input", {
                        className:
                          "wpcf7-form-control wpcf7-submit has-spinner btn btn-style-site",
                        type: "submit",
                        defaultValue: t(locale, "submitBook"),
                      }),
                    ),
                  ),
                  h("div", {
                    className: "wpcf7-response-output",
                    "aria-hidden": "true",
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
    h(
      "div",
      {
        className: "modal fade",
        id: "book_now",
        tabIndex: "-1",
        role: "dialog",
        "aria-labelledby": "exampleModalLabel",
        "aria-hidden": "true",
      },
      h(
        "div",
        { className: "modal-dialog", role: "document" },
        h(
          "div",
          { className: "modal-content" },
          h(
            "div",
            { className: "modal-body" },
            " ",
            h(
              "button",
              {
                type: "button",
                className: "close",
                "data-dismiss": "modal",
                "aria-label": "Close",
              },
              " ",
              h("span", { "aria-hidden": "true" }, "×"),
              " ",
            ),
            h(
              "div",
              { className: "order_form" },
              h(
                "div",
                { className: "title_light text-center" },
                " ",
                t(locale, "puppetModalTitle"),
                " ",
                h("span", null, t(locale, "puppetModalHighlight")),
              ),
              h(
                "div",
                {
                  className: "wpcf7 no-js",
                  id: "wpcf7-f413-o3",
                  lang: "vi",
                  dir: "ltr",
                  "data-wpcf7-id": "413",
                },
                h(
                  "div",
                  { className: "screen-reader-response" },
                  h("p", {
                    role: "status",
                    "aria-live": "polite",
                    "aria-atomic": "true",
                  }),
                  h("ul", null),
                ),
                h(
                  "form",
                  {
                    action: "/#wpcf7-f413-o3",
                    method: "post",
                    className: "wpcf7-form init",
                    "aria-label": "Contact form",
                    noValidate: true,
                    "data-status": "init",
                  },
                  h(
                    "fieldset",
                    { className: "hidden-fields-container" },
                    h("input", {
                      type: "hidden",
                      name: "_wpcf7",
                      defaultValue: "413",
                    }),
                    h("input", {
                      type: "hidden",
                      name: "_wpcf7_version",
                      defaultValue: "6.1.2",
                    }),
                    h("input", {
                      type: "hidden",
                      name: "_wpcf7_locale",
                      defaultValue: "vi",
                    }),
                    h("input", {
                      type: "hidden",
                      name: "_wpcf7_unit_tag",
                      defaultValue: "wpcf7-f413-o3",
                    }),
                    h("input", {
                      type: "hidden",
                      name: "_wpcf7_container_post",
                      defaultValue: "0",
                    }),
                    h("input", {
                      type: "hidden",
                      name: "_wpcf7_posted_data_hash",
                      defaultValue: "",
                    }),
                  ),
                  h(
                    "div",
                    { className: "row" },
                    h(
                      "div",
                      { className: "col-sm-6" },
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {
                            className: "wpcf7-form-control-wrap",
                            "data-name": "name_customer",
                          },
                          h("input", {
                            size: "40",
                            maxLength: "400",
                            className:
                              "wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style",
                            "aria-required": "true",
                            "aria-invalid": "false",
                            placeholder: t(locale, "fieldFullName"),
                            defaultValue: "",
                            type: "text",
                            name: "name_customer",
                          }),
                        ),
                      ),
                    ),
                    h(
                      "div",
                      { className: "col-sm-6" },
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {
                            className: "wpcf7-form-control-wrap",
                            "data-name": "phone_number",
                          },
                          h("input", {
                            size: "40",
                            maxLength: "400",
                            className:
                              "wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style",
                            "aria-required": "true",
                            "aria-invalid": "false",
                            placeholder: t(locale, "fieldPhone"),
                            defaultValue: "",
                            type: "text",
                            name: "phone_number",
                          }),
                        ),
                      ),
                    ),
                    h("div", { className: "w-100" }),
                    h(
                      "div",
                      { className: "col-sm-4" },
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {
                            className: "wpcf7-form-control-wrap",
                            "data-name": "person_num",
                          },
                          h(
                            "select",
                            {
                              className:
                                "wpcf7-form-control wpcf7-select form-control input_style",
                              "aria-invalid": "false",
                              name: "person_num",
                            },
                            h("option", { value: `1 ${t(locale, "personCountSingular")}` }, `1 ${t(locale, "personCountSingular")}`),
                            h("option", { value: `2 ${t(locale, "personCount")}` }, `2 ${t(locale, "personCount")}`),
                            h("option", { value: `3 ${t(locale, "personCount")}` }, `3 ${t(locale, "personCount")}`),
                            h("option", { value: `4 ${t(locale, "personCount")}` }, `4 ${t(locale, "personCount")}`),
                            h("option", { value: `5 ${t(locale, "personCount")}` }, `5 ${t(locale, "personCount")}`),
                            h("option", { value: `6 ${t(locale, "personCount")}` }, `6 ${t(locale, "personCount")}`),
                            h("option", { value: `7 ${t(locale, "personCount")}` }, `7 ${t(locale, "personCount")}`),
                            h("option", { value: `8 ${t(locale, "personCount")}` }, `8 ${t(locale, "personCount")}`),
                            h("option", { value: `9 ${t(locale, "personCount")}` }, `9 ${t(locale, "personCount")}`),
                            h("option", { value: `10 ${t(locale, "personCount")}` }, `10 ${t(locale, "personCount")}`),
                            h(
                              "option",
                              { value: `${t(locale, "personCountPlus")}` },
                              `${t(locale, "personCountPlus")}`,
                            ),
                          ),
                        ),
                      ),
                    ),
                    h(
                      "div",
                      { className: "col-sm-4" },
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {
                            className: "wpcf7-form-control-wrap",
                            "data-name": "date_info",
                          },
                          h("input", {
                            className:
                              "wpcf7-form-control wpcf7-date wpcf7-validates-as-required wpcf7-validates-as-date form-control input_style",
                            "aria-required": "true",
                            "aria-invalid": "false",
                            placeholder: t(locale, "fieldDate"),
                            defaultValue: "",
                            type: "date",
                            name: "date_info",
                          }),
                        ),
                      ),
                    ),
                    h(
                      "div",
                      { className: "col-sm-4" },
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          {
                            className: "wpcf7-form-control-wrap",
                            "data-name": "branch",
                          },
                          h(
                            "select",
                            {
                              className:
                                "wpcf7-form-control wpcf7-select wpcf7-validates-as-required form-control input_style",
                              "aria-required": "true",
                              "aria-invalid": "false",
                              name: "branch",
                            },
                            h(
                              "option",
                              { value: "BÚN QUÊ CÔ NGA - BÀU CÁT 6" },
                              "BÚN QUÊ CÔ NGA - BÀU CÁT 6",
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  h(
                    "div",
                    { className: "text-center" },
                    h(
                      "p",
                      null,
                      h("input", {
                        className:
                          "wpcf7-form-control wpcf7-submit has-spinner btn btn-style-site",
                        type: "submit",
                        defaultValue: t(locale, "submitSend"),
                      }),
                    ),
                  ),
                  h("div", {
                    className: "wpcf7-response-output",
                    "aria-hidden": "true",
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
    h(
      "div",
      { className: "james__cta" },
      h(
        "ul",
        null,
        h(
          "li",
          null,
          h(
            "a",
            { href: "tel:02862885577" },
            h("img", {
              src: "/apps/themes/bundau/images/messenger.svg",
              alt: "",
            }),
          ),
        ),
        h(
          "li",
          null,
          h(
            "a",
            { href: "https://m.me/524859060858305", target: "_blank" },
            h("img", {
              src: "/apps/themes/bundau/images/hotline.svg",
              alt: "",
            }),
          ),
        ),
      ),
    ),
  );
}
