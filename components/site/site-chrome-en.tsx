import Link from "next/link";

const BRANCHES_EN = [
  "NGUYEN TRUONG TO BRANCH",
  "QUOC HUONG BRANCH",
  "NGUYEN VAN TRANG BRANCH",
  "PHAN XICH LONG BRANCH",
  "HONG HA BRANCH",
  "NGUYEN GIA TRI BRANCH",
  "DONG DEN BRANCH",
  "PHU MY HUNG BRANCH",
];

const GUEST_COUNTS = [
  "1 PERSON",
  "2 PEOPLE",
  "3 PEOPLE",
  "4 PEOPLE",
  "5 PEOPLE",
  "6 PEOPLE",
  "7 PEOPLE",
  "8 PEOPLE",
  "9 PEOPLE",
  "10 PEOPLE",
  "10+ PEOPLE",
];

export function SiteHeaderEn() {
  return (
    <header id="header_site">
      <div className="container">
        <div className="row">
          <div className="col-md-2 col-4">
            {" "}
            <Link href="/en">
              <figure>
                {" "}
                <img
                  src="/apps/uploads/2018/09/logo.png"
                  className="img-fluid"
                  alt=""
                />
              </figure>{" "}
            </Link>
            <div className="menu_site">
              {" "}
              <img
                src="/apps/themes/bundau/img/icon_menu.png"
                className="img-fluid"
                alt=""
              />{" "}
              <span>Menu</span>
              <div className="nav_primary">
                <ul id="menu-menu-chinh" className="list-unstyled">
                  <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-home current-menu-item">
                    <Link href="/en" aria-current="page">
                      Home
                    </Link>
                  </li>
                  <li className="menu-item menu-item-type-post_type menu-item-object-page">
                    <Link href="/en/menu">Menu</Link>
                  </li>
                  <li className="menu-item menu-item-type-post_type menu-item-object-page">
                    <Link href="/en/mua-roi-nuoc">Water Puppet Show</Link>
                  </li>
                  <li className="menu-item menu-item-type-post_type menu-item-object-page">
                    <Link href="/tin-tuc/">News</Link>
                  </li>
                  <li className="menu-item menu-item-type-post_type menu-item-object-page">
                    <Link href="/en/tuyen-dung">Careers</Link>
                  </li>
                  <li className="menu-item menu-item-type-post_type menu-item-object-page">
                    <Link href="/en/cua-hang">Our Stores</Link>
                  </li>
                  <li className="menu-item menu-item-type-post_type menu-item-object-page">
                    <Link href="/en/nhuong-quyen-dau-homemade">
                      FRANCHISE BÚN QUÊ CÔ NGA
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-7 col-8">
            <div className="pull-right header_time d-none d-md-block">
              {" DAY "}
              <span>BUN</span>
              {" MONTH "}
              <span>DAU</span>
              {" YEAR "}
              <span>MAM TOM</span>
            </div>
            <div className="title_line_top"> THOI BAO</div>
            <div className="text-center title_site_head"> BUN DAU</div>
            <div className="slogan_site text-center">
              {" "}
              MODERN - FRESH - CONVENIENT
            </div>
            <div className="special text-center d-block d-md-none">
              {" "}
              A SPECIAL EXPERIENCE, ONLY AT ĐẬU
            </div>
          </div>
          <div className="col-md-3 d-none d-md-block">
            <div className="site_info text-center">
              <div className="title_gray"> Head Office</div>
              <div className="sub_title">
                {" "}
                BÚN QUÊ CÔ NGA <br /> BUN DAU MAM TOM & MORE
              </div>{" "}
              <span data-aos="fade-righr">******</span>
              <div className="address_head_site">
                {" "}
                <span>Address:</span> 91 Xuan Thuy, Thao Dien Ward, District 2,
                Ho Chi Minh City
              </div>{" "}
              <span>******</span>
              <div className="phone_head_site">
                {" "}
                <span>Phone:</span> 0938088284
              </div>{" "}
              <span>******</span>
              <div className="email_head_site">
                {" "}
                <span>Email:</span> info@dauhomemade.com
              </div>
            </div>
          </div>
          <div className="col-md-2" />
          <div className="col-md-7">
            <div className="special text-center d-none d-md-block">
              {" "}
              A SPECIAL EXPERIENCE, ONLY AT ĐẬU
            </div>
          </div>
          <div className="col-md-3 text-center">
            <ul className="language_box">
              <li className="">
                <Link href="/">Tiếng Việt</Link>
              </li>
              <li className="current-lang">
                <Link href="/en" aria-current="page">
                  English
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}

export function SiteFooterEn() {
  return (
    <footer id="footer_site">
      <div className="container">
        <div className="box_follow">
          <div className="title_red text-center">
            <span>BOOK A TABLE NOW</span>
          </div>
          <div
            className="wpcf7 no-js"
            id="wpcf7-f382-o1-en"
            lang="en"
            dir="ltr"
          >
            <div className="screen-reader-response">
              <p role="status" aria-live="polite" aria-atomic="true" />
              <ul />
            </div>
            <form
              action="/en/#wpcf7-f382-o1-en"
              method="post"
              className="wpcf7-form init"
              aria-label="Contact form"
              noValidate
              data-status="init"
            >
              <p>Book a table now for the best service</p>
              <p>from Bún Quê Cô Nga</p>
              <div className="row justify-content-center">
                <div className="col-sm-5">
                  <p>
                    <span
                      className="wpcf7-form-control-wrap"
                      data-name="full_name"
                    >
                      <input
                        size={40}
                        maxLength={400}
                        className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control my-3 input_style"
                        aria-required="true"
                        aria-invalid="false"
                        placeholder="Full name"
                        defaultValue=""
                        type="text"
                        name="full_name"
                      />
                    </span>
                  </p>
                </div>
                <div className="col-sm-5">
                  <p>
                    <span
                      className="wpcf7-form-control-wrap"
                      data-name="phone_number"
                    >
                      <input
                        size={40}
                        maxLength={400}
                        className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control my-3 input_style"
                        aria-required="true"
                        aria-invalid="false"
                        placeholder="Phone number"
                        defaultValue=""
                        type="text"
                        name="phone_number"
                      />
                    </span>
                  </p>
                </div>
                <div className="col-sm-7">
                  <p>
                    <span
                      className="wpcf7-form-control-wrap"
                      data-name="branch"
                    >
                      <select
                        className="wpcf7-form-control wpcf7-select wpcf7-validates-as-required form-control my-3 input_style"
                        aria-required="true"
                        aria-invalid="false"
                        name="branch"
                      >
                        {BRANCHES_EN.map((branch) => (
                          <option key={branch} value={branch}>
                            {branch}
                          </option>
                        ))}
                      </select>
                    </span>
                  </p>
                </div>
                <div className="col-sm-3">
                  <p>
                    <span
                      className="wpcf7-form-control-wrap"
                      data-name="person_num"
                    >
                      <select
                        className="wpcf7-form-control wpcf7-select form-control my-3 input_style"
                        aria-invalid="false"
                        name="person_num"
                      >
                        {GUEST_COUNTS.map((count) => (
                          <option key={count} value={count}>
                            {count}
                          </option>
                        ))}
                      </select>
                    </span>
                  </p>
                </div>
                <div className="col-sm-5">
                  <p>
                    <span
                      className="wpcf7-form-control-wrap"
                      data-name="date_info"
                    >
                      <input
                        className="wpcf7-form-control wpcf7-date wpcf7-validates-as-required wpcf7-validates-as-date form-control my-3 input_style"
                        aria-required="true"
                        aria-invalid="false"
                        placeholder="DD / MM / YYYY"
                        defaultValue=""
                        type="date"
                        name="date_info"
                      />
                    </span>
                  </p>
                </div>
                <div className="col-sm-5">
                  <p>
                    <span
                      className="wpcf7-form-control-wrap"
                      data-name="time_info"
                    >
                      <input
                        size={40}
                        maxLength={400}
                        className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control my-3 input_style"
                        aria-required="true"
                        aria-invalid="false"
                        placeholder="TIME"
                        defaultValue=""
                        type="text"
                        name="time_info"
                      />
                    </span>
                  </p>
                </div>
              </div>
              <div className="text-center">
                <p>
                  <input
                    className="wpcf7-form-control wpcf7-submit has-spinner btn btn-style-site"
                    type="submit"
                    defaultValue="Book now"
                  />
                </p>
              </div>
              <div className="wpcf7-response-output" aria-hidden="true" />
            </form>
          </div>
        </div>
        <div className="footer_info">
          <div className="row margin-0">
            <div className="col-12 col-md padding-0 order-md-2">
              {" "}
              <Link href="/en">
                <figure className="logo_footer">
                  {" "}
                  <img
                    src="/apps/uploads/2018/09/logo.png"
                    width="193px"
                    className="img-fluid"
                    alt=""
                  />
                </figure>{" "}
              </Link>
            </div>
            <div className="col-12 col-md padding-0 order-1">
              <div className="title_gray"> BÚN QUÊ CÔ NGA COMPANY LIMITED</div>{" "}
              <span>*****</span>
              <p>
                <span>Address:</span> 91 Xuan Thuy, Thao Dien Ward, District 2,
                Ho Chi Minh City
              </p>
              <p>
                <span>Phone:</span> 0938088284
              </p>
              <p>
                <span>Email:</span> info@dauhomemade.com
              </p>
              <p>
                <span>Business registration number:</span> 0314520024
              </p>
              <p>
                <span>Issue date:</span> 17/07/2017
              </p>
              <p>
                <span>Issued by:</span> Ho Chi Minh City Department of Planning
                & Investment
              </p>
            </div>
            <div className="col-12 col-md padding-0 order-3">
              <div className="title_gray"> site map</div> <span>*****</span>
              <ul id="menu-menu-footer" className="list-unstyled menu_ft">
                <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-home current-menu-item">
                  <Link href="/en" aria-current="page">
                    Home
                  </Link>
                </li>
                <li className="menu-item menu-item-type-post_type menu-item-object-page">
                  <Link href="/en/cua-hang">Our Stores</Link>
                </li>
                <li className="menu-item menu-item-type-post_type menu-item-object-page">
                  <Link href="/en/mua-roi-nuoc">Water Puppet Show</Link>
                </li>
                <li className="menu-item menu-item-type-post_type menu-item-object-page">
                  <Link href="/en/menu">Menu</Link>
                </li>
                <li className="menu-item menu-item-type-post_type menu-item-object-page">
                  <Link href="/en/tuyen-dung">Careers</Link>
                </li>
                <li className="menu-item menu-item-type-post_type menu-item-object-page">
                  <Link href="/tin-tuc/">News</Link>
                </li>
                <li className="menu-item menu-item-type-post_type menu-item-object-page">
                  <Link href="/en/chinh-sach-bao-ve-khach-hang">
                    Customer Protection Policy
                  </Link>
                </li>
                <li className="menu-item menu-item-type-post_type menu-item-object-page">
                  <Link href="/en/chinh-sach-doi-tra">Return Policy</Link>
                </li>
              </ul>
              <div className="row margin-0">
                <div className="col-md-6 padding-0">
                  <div className="title_gray"> Connect with us</div>
                </div>
                <div className="col-md-6 padding-0">
                  <ul className="list-inline social">
                    <li className="list-inline-item">
                      <a href="https://www.facebook.com/BunDauMamTomDauHomemade">
                        <i className="fa fa-facebook" aria-hidden="true" />
                      </a>
                    </li>
                    <li className="list-inline-item">
                      <a href="https://www.youtube.com/channel/UCkWJsDes9HksyaD65sKZbOw/featured">
                        <i className="fa fa-youtube-play" aria-hidden="true" />
                      </a>
                    </li>
                    <li className="list-inline-item">
                      <a href="http://twitter.com/">
                        <i className="fa fa-twitter" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="col-md-12 px-0">
                  {" "}
                  <a href="http://online.gov.vn/HomePage/CustomWebsiteDisplay.aspx?DocId=52613">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/apps/uploads/2019/04/dathongbao.png"
                      className="img-fluid"
                      style={{ borderRadius: "10px", maxHeight: "60px" }}
                      alt=""
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="copyright">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              Copyright © 2018 Dauhomemade.com. All right reserved
            </div>
            <div className="col-md-6 web-by">
              {" "}
              Website by{" "}
              <a
                target="_blank"
                href="https://commacreative.vn"
                rel="noreferrer"
              >
                Comma
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SiteOverlaysEn() {
  return (
    <>
      <div className="menu_fixed_right">
        <ul className="list-unstyled menu_right">
          <li className="order_cta">
            <a
              href="javascript:;"
              data-toggle="modal"
              data-target="#order_form"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/apps/themes/bundau/img/order.png" alt="" />
            </a>
          </li>
          <li className="cart_mini">
            <a href="javascript:;">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/apps/themes/bundau/img/bag.png" alt="" />
            </a>
            <div className="number_item"> 0</div>
          </li>
        </ul>
        <div className="cart_info">
          <h3 className="title_red">
            Cart <span className="pull-right">(0 items)</span>
          </h3>
          <p className="woocommerce-mini-cart__empty-message">
            No products in the cart.
          </p>
        </div>
      </div>
      <div className="bg_site" />
      <div className="bg_dirty" />
      <div className="texture" />
      <div
        className="modal fade"
        id="order_form"
        tabIndex={-1}
        role="dialog"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-body">
              {" "}
              <button
                type="button"
                className="close"
                data-dismiss="modal"
                aria-label="Close"
              >
                {" "}
                <span aria-hidden="true">×</span>{" "}
              </button>
              <div className="order_form">
                <div className="title_light text-center">
                  {" "}
                  BOOK A TABLE NOW!
                </div>
                <div
                  className="wpcf7 no-js"
                  id="wpcf7-f383-o2-en"
                  lang="en"
                  dir="ltr"
                >
                  <div className="screen-reader-response">
                    <p role="status" aria-live="polite" aria-atomic="true" />
                    <ul />
                  </div>
                  <form
                    action="/en/#wpcf7-f383-o2-en"
                    method="post"
                    className="wpcf7-form init"
                    aria-label="Contact form"
                    noValidate
                    data-status="init"
                  >
                    <div className="row">
                      <div className="col-sm-6">
                        <p>
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="full_name"
                          >
                            <input
                              size={40}
                              maxLength={400}
                              className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style"
                              aria-required="true"
                              aria-invalid="false"
                              placeholder="Full name"
                              defaultValue=""
                              type="text"
                              name="full_name"
                            />
                          </span>
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p>
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="phone_number"
                          >
                            <input
                              size={40}
                              maxLength={400}
                              className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style"
                              aria-required="true"
                              aria-invalid="false"
                              placeholder="Phone number"
                              defaultValue=""
                              type="text"
                              name="phone_number"
                            />
                          </span>
                        </p>
                      </div>
                      <div className="col-sm-8">
                        <p>
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="branch"
                          >
                            <select
                              className="wpcf7-form-control wpcf7-select wpcf7-validates-as-required form-control input_style"
                              aria-required="true"
                              aria-invalid="false"
                              name="branch"
                            >
                              {BRANCHES_EN.map((branch) => (
                                <option key={branch} value={branch}>
                                  {branch}
                                </option>
                              ))}
                            </select>
                          </span>
                        </p>
                      </div>
                      <div className="col-sm-4">
                        <p>
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="person_num"
                          >
                            <select
                              className="wpcf7-form-control wpcf7-select form-control input_style"
                              aria-invalid="false"
                              name="person_num"
                            >
                              {GUEST_COUNTS.map((count) => (
                                <option key={count} value={count}>
                                  {count}
                                </option>
                              ))}
                            </select>
                          </span>
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p>
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="date_info"
                          >
                            <input
                              className="wpcf7-form-control wpcf7-date wpcf7-validates-as-required wpcf7-validates-as-date form-control input_style"
                              aria-required="true"
                              aria-invalid="false"
                              placeholder="DD / MM / YYYY"
                              defaultValue=""
                              type="date"
                              name="date_info"
                            />
                          </span>
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p>
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="time_info"
                          >
                            <input
                              size={40}
                              maxLength={400}
                              className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style"
                              aria-required="true"
                              aria-invalid="false"
                              placeholder="TIME"
                              defaultValue=""
                              type="text"
                              name="time_info"
                            />
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="text-center">
                      <p>
                        <input
                          className="wpcf7-form-control wpcf7-submit has-spinner btn btn-style-site"
                          type="submit"
                          defaultValue="Book"
                        />
                      </p>
                    </div>
                    <div className="wpcf7-response-output" aria-hidden="true" />
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="modal fade"
        id="book_now"
        tabIndex={-1}
        role="dialog"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-body">
              {" "}
              <button
                type="button"
                className="close"
                data-dismiss="modal"
                aria-label="Close"
              >
                {" "}
                <span aria-hidden="true">×</span>{" "}
              </button>
              <div className="order_form">
                <div className="title_light text-center">
                  {" "}
                  EXPERIENCE <span>FOLK ART</span>
                </div>
                <div
                  className="wpcf7 no-js"
                  id="wpcf7-f413-o3-en"
                  lang="en"
                  dir="ltr"
                >
                  <div className="screen-reader-response">
                    <p role="status" aria-live="polite" aria-atomic="true" />
                    <ul />
                  </div>
                  <form
                    action="/en/#wpcf7-f413-o3-en"
                    method="post"
                    className="wpcf7-form init"
                    aria-label="Contact form"
                    noValidate
                    data-status="init"
                  >
                    <div className="row">
                      <div className="col-sm-6">
                        <p>
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="name_customer"
                          >
                            <input
                              size={40}
                              maxLength={400}
                              className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style"
                              aria-required="true"
                              aria-invalid="false"
                              placeholder="Full name"
                              defaultValue=""
                              type="text"
                              name="name_customer"
                            />
                          </span>
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p>
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="phone_number"
                          >
                            <input
                              size={40}
                              maxLength={400}
                              className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control input_style"
                              aria-required="true"
                              aria-invalid="false"
                              placeholder="Phone number"
                              defaultValue=""
                              type="text"
                              name="phone_number"
                            />
                          </span>
                        </p>
                      </div>
                      <div className="w-100" />
                      <div className="col-sm-4">
                        <p>
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="person_num"
                          >
                            <select
                              className="wpcf7-form-control wpcf7-select form-control input_style"
                              aria-invalid="false"
                              name="person_num"
                            >
                              {GUEST_COUNTS.map((count) => (
                                <option key={count} value={count}>
                                  {count}
                                </option>
                              ))}
                            </select>
                          </span>
                        </p>
                      </div>
                      <div className="col-sm-4">
                        <p>
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="date_info"
                          >
                            <input
                              className="wpcf7-form-control wpcf7-date wpcf7-validates-as-required wpcf7-validates-as-date form-control input_style"
                              aria-required="true"
                              aria-invalid="false"
                              placeholder="DD / MM / YYYY"
                              defaultValue=""
                              type="date"
                              name="date_info"
                            />
                          </span>
                        </p>
                      </div>
                      <div className="col-sm-4">
                        <p>
                          <span
                            className="wpcf7-form-control-wrap"
                            data-name="branch"
                          >
                            <select
                              className="wpcf7-form-control wpcf7-select wpcf7-validates-as-required form-control input_style"
                              aria-required="true"
                              aria-invalid="false"
                              name="branch"
                            >
                              <option value="NGUYEN VAN TRANG BRANCH">
                                NGUYEN VAN TRANG BRANCH
                              </option>
                            </select>
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="text-center">
                      <p>
                        <input
                          className="wpcf7-form-control wpcf7-submit has-spinner btn btn-style-site"
                          type="submit"
                          defaultValue="Send now"
                        />
                      </p>
                    </div>
                    <div className="wpcf7-response-output" aria-hidden="true" />
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="james__cta">
        <ul>
          <li>
            <a href="tel:02862885577">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/apps/themes/bundau/images/messenger.svg" alt="" />
            </a>
          </li>
          <li>
            <a
              href="https://m.me/524859060858305"
              target="_blank"
              rel="noreferrer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/apps/themes/bundau/images/hotline.svg" alt="" />
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
