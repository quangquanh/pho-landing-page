import type { JobPosting } from "@/src/generated/prisma/client";
import { JobList } from "@/components/backend-content";

export default function TuyenDungContentEn({ jobs = [] }: { jobs?: JobPosting[] }) {
  return (
    <div className="content_site page_recruitment">
      <div className="container">
        <div className="box_top">
          <div className="row">
            <div className="col-md-4">
              <div className="title_gray text-center">Careers</div>
            </div>
            <div className="col-md-8">
              <p>
                We are always looking for colleagues who share our passion. If
                you are looking for a stable job, or want to work in a
                professional yet warm, family-like environment, or dream of
                bringing Bún Quê Cô Nga and Vietnamese culture further afield,
                we would love to welcome you!
              </p>
            </div>
          </div>
        </div>
        <div className="border_gray">
          <div className="dash_line" />
          <div className="row">
            <div className="col-md-4">
              <figure className="img_up">
                {" "}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/apps/themes/bundau/img/tuyendung.png" className="img-fluid" alt="" />
              </figure>
            </div>
          </div>
          <JobList jobs={jobs} />
        </div>
      </div>
    </div>
  );
}
