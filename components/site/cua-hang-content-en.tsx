const BRANCH_OPTIONS_EN = [
  "NGUYEN TRUONG TO BRANCH",
  "QUOC HUONG BRANCH",
  "NGUYEN VAN TRANG BRANCH",
  "PHAN XICH LONG BRANCH",
  "HONG HA BRANCH",
  "NGUYEN GIA TRI BRANCH",
  "DONG DEN BRANCH",
  "PHU MY HUNG BRANCH",
];

const GUEST_COUNTS_EN = [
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

const STORE_LIST_EN = [
  {
    id: "1",
    name: "NGUYEN GIA TRI BRANCH",
    location: "<img src=''><div class='title_light text-center'>NGUYEN GIA TRI BRANCH</div>|| || || 1",
    address: "213 Nguyen Gia Tri, Thanh My Tay Ward, Ho Chi Minh City",
    phone: "0901.088.284",
  },
  {
    id: "2",
    name: "PHU MY HUNG BRANCH",
    location:
      "<img src='/apps/uploads/2020/12/Copy-of-IMG_0580-17-400x270.jpg'><div class='title_light text-center'>PHU MY HUNG BRANCH</div>|| || || 2",
    address: "Shop S75-1 Sky Garden 3 -R1-3, 24 Pham Van Nghi, Tan Hung Ward, Ho Chi Minh City",
    phone: "0939.708.486",
  },
  {
    id: "3",
    name: "QUOC HUONG BRANCH",
    location:
      "<img src='/apps/uploads/2020/12/Copy-of-IMG_0580-17-400x270.jpg'><div class='title_light text-center'>QUOC HUONG BRANCH</div>|| || || 3",
    address: "14R Quoc Huong, An Khanh Ward, Ho Chi Minh City",
    phone: "0937888284",
  },
  {
    id: "4",
    name: "DONG DEN BRANCH",
    location:
      "<img src='/apps/uploads/2019/11/9562C2A1-0B57-4AFB-8DE9-BB59113B7CB3-400x270.jpeg'><div class='title_light text-center'>DONG DEN BRANCH</div>|| 10.786847|| 106.643531|| 4",
    address: "241 Dong Den, Bay Hien Ward, Ho Chi Minh City",
    phone: "+84 932 488 284",
  },
  {
    id: "5",
    name: "NGUYEN TRUONG TO BRANCH",
    location:
      "<img src='/apps/uploads/2018/10/IMG_9943-400x270.jpg'><div class='title_light text-center'>NGUYEN TRUONG TO BRANCH</div>|| 10.7640249|| 106.7043575|| 5",
    address: "42 Nguyen Truong To, Xom Chieu Ward, Ho Chi Minh City",
    phone: "+84931 08 82 84",
  },
  {
    id: "6",
    name: "NGUYEN VAN TRANG BRANCH",
    location:
      "<img src='/apps/uploads/2018/10/dsc2049-2088-400x270.jpg'><div class='title_light text-center'>NGUYEN VAN TRANG BRANCH</div>|| 10.769730|| 106.692650|| 6",
    address: "01 Nguyen Van Trang, Ben Thanh Ward, Ho Chi Minh City",
    phone: "+84939 88 82 84",
  },
  {
    id: "7",
    name: "PHAN XICH LONG BRANCH",
    location:
      "<img src='/apps/uploads/2018/10/dsc0023-2403-400x270.jpg'><div class='title_light text-center'>PHAN XICH LONG BRANCH</div>|| 10.7967425|| 106.6908972|| 7",
    address: "25 Phan Xich Long, Gia Dinh Ward, Ho Chi Minh City",
    phone: "+84938 88 82 84",
  },
  {
    id: "8",
    name: "HONG HA BRANCH",
    location:
      "<img src='/apps/uploads/2018/10/dsc0452-3483-400x270.jpg'><div class='title_light text-center'>HONG HA BRANCH</div>|| 10.8132619|| 106.6665338|| 8",
    address: "06 Hong Ha, Tan Son Hoa Ward, Ho Chi Minh City (opposite Tan Son Nhat Airport).",
    phone: "+84938 08 82 84",
  },
];

export default function CuaHangContentEn() {
  return (
    <div className="content_site store_site">
      <div className="container">
        <div className="row">
          <div className="col-sm-5">
            <div className="border_gray list_point_store">
              <div className="title_red">
                {" "}
                Our Stores <br /> đậu homemade
              </div>
              <div className="inner_content">
                <ul className="list-unstyled">
                  {STORE_LIST_EN.map((store) => (
                    <li key={store.id} className="clickshowmap">
                      <div className="item" data-location={store.location}>
                        {" "}
                        <a id={store.id} href="javascript:;">
                          {" "}
                          <span className="title_gray">{store.name}</span>{" "}
                        </a>
                        <p>Address: {store.address}</p>
                        <p>Phone: {store.phone}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="col-sm-7">
            <div id="map" />
            <div className="order_form">
              <div className="title_light text-center"> BOOK A TABLE NOW!</div>
              <div
                className="wpcf7 no-js"
                id="wpcf7-f383-o1-en"
                lang="en"
                dir="ltr"
                data-wpcf7-id="383"
              >
                <div className="screen-reader-response">
                  <p role="status" aria-live="polite" aria-atomic="true" />
                  <ul />
                </div>
                <form
                  action="/en/cua-hang/#wpcf7-f383-o1-en"
                  method="post"
                  className="wpcf7-form init"
                  aria-label="Contact form"
                  noValidate
                  data-status="init"
                >
                  <fieldset className="hidden-fields-container">
                    <input type="hidden" name="_wpcf7" defaultValue="383" />
                    <input type="hidden" name="_wpcf7_version" defaultValue="6.1.2" />
                    <input type="hidden" name="_wpcf7_locale" defaultValue="en" />
                    <input type="hidden" name="_wpcf7_unit_tag" defaultValue="wpcf7-f383-o1-en" />
                    <input type="hidden" name="_wpcf7_container_post" defaultValue="0" />
                    <input type="hidden" name="_wpcf7_posted_data_hash" defaultValue="" />
                  </fieldset>
                  <div className="row">
                    <div className="col-sm-6">
                      <p>
                        <span className="wpcf7-form-control-wrap" data-name="full_name">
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
                        <span className="wpcf7-form-control-wrap" data-name="phone_number">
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
                        <span className="wpcf7-form-control-wrap" data-name="branch">
                          <select
                            className="wpcf7-form-control wpcf7-select wpcf7-validates-as-required form-control input_style"
                            aria-required="true"
                            aria-invalid="false"
                            name="branch"
                          >
                            {BRANCH_OPTIONS_EN.map((branch) => (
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
                        <span className="wpcf7-form-control-wrap" data-name="person_num">
                          <select
                            className="wpcf7-form-control wpcf7-select form-control input_style"
                            aria-invalid="false"
                            name="person_num"
                          >
                            {GUEST_COUNTS_EN.map((count) => (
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
                        <span className="wpcf7-form-control-wrap" data-name="date_info">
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
                        <span className="wpcf7-form-control-wrap" data-name="time_info">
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
                        defaultValue="Book now"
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
  );
}
