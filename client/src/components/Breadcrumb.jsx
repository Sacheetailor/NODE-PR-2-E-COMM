import { Link } from "react-router-dom";
import "./Breadcrumb.css";

const Breadcrumb = ({ title }) => {

  return (

    <div className="breadcrumb">

      <div className="breadcrumb-container">

        <Link to="/">

          Home

        </Link>

        <span>

          /

        </span>

        <h4>

          {title}

        </h4>

      </div>

    </div>

  );

};

export default Breadcrumb;