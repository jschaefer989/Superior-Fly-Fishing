import { Link } from "react-router-dom";
import { Links } from "../Pages/Links";

export const HeaderContactInfo = () => {
  return (
    <div className="top-bar">
      <div className="breadcrumbs">
        <Link className="breadcrumb-btn" to={`/${Links.ContactUs}`}>
          CONTACT US
        </Link>
      </div>
      <Socials />
    </div>
  );
};

function Socials() {
  return (
    <div className="socials">
      <a
        className="icon-btn"
        href="https://www.facebook.com/superiorflyangler"
        target="_blank"
        rel="noreferrer"
      >
        FB
      </a>
      <button className="icon-btn" type="button">
        IG
      </button>
    </div>
  );
}