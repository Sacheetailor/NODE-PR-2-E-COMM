import { Link } from "react-router-dom";
import "./CategoryCard.css";

const CategoryCard = ({ category }) => {

  return (

    <Link
      to={`/category/${category.slug}`}
      className="category-card"
    >

      <div className="category-image">

        <img
          src={category.image}
          alt={category.name}
        />

      </div>

      <div className="category-content">

        <h2>

          {category.name}

        </h2>

        <p>

          Explore Collection

        </p>

      </div>

    </Link>

  );

};

export default CategoryCard;