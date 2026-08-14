import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaSearch,
  FaShoppingBag,
  FaUserCircle,
  FaHeart,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import logo from "../assets/logo.png";
import "./Navbar.css";

const Navbar = () => {

  const [menu, setMenu] = useState("");

  const [mobileMenu, setMobileMenu] = useState(false);

  const openMenu = (value) => {

    setMenu(value);

  };

  const closeMenu = () => {

    setMenu("");

  };

  return (

    <>

      {/* ===========================
            TOP NAVBAR
      ============================ */}

      <header className="top-navbar">

        <div className="logo">

          <Link to="/">

            <img
              src={logo}
              alt="AJIO"
            />

          </Link>

        </div>

        {/* Search */}

        <div className="search-box">

          <input

            type="text"

            placeholder="Search Products, Brands & More"

          />

          <button>

            <FaSearch />

          </button>

        </div>

        {/* Right Menu */}

        <div className="right-menu">

          <NavLink to="/login">

            Sign In

          </NavLink>

          <span>|</span>

          <NavLink to="/register">

            Join AJIO

          </NavLink>

          <NavLink to="/profile">

            <FaUserCircle />

          </NavLink>

          <NavLink to="/wishlist">

            <FaHeart />

          </NavLink>

          <NavLink to="/cart">

            <FaShoppingBag />

          </NavLink>

        </div>

        {/* Mobile Toggle */}

        <div
          className="mobile-toggle"
          onClick={() =>
            setMobileMenu(!mobileMenu)
          }
        >

          {

            mobileMenu

              ? <FaTimes />

              : <FaBars />

          }

        </div>

      </header>

      {/* ===========================
            CATEGORY NAVBAR
      ============================ */}

      <nav
        className={
          mobileMenu
            ? "category-navbar active"
            : "category-navbar"
        }
      >

        <NavLink to="/">

          HOME

        </NavLink>
        {/* ===========================
                MEN
        =========================== */}

        <div
          className="menu-item"
          onMouseEnter={() => openMenu("men")}
          onMouseLeave={closeMenu}
        >

          <NavLink to="/men">

            MEN

          </NavLink>

          {

            menu === "men" && (

              <div className="mega-menu">

                <div>

                  <h4>Topwear</h4>

                  <Link to="/products/men/tshirts">
                    T-Shirts
                  </Link>

                  <Link to="/products/men/shirts">
                    Casual Shirts
                  </Link>

                  <Link to="/products/men/polos">
                    Polo T-Shirts
                  </Link>

                  <Link to="/products/men/jackets">
                    Jackets
                  </Link>

                  <Link to="/products/men/sweatshirts">
                    Sweatshirts
                  </Link>

                  <Link to="/products/men/blazers">
                    Blazers
                  </Link>

                </div>

                <div>

                  <h4>Bottomwear</h4>

                  <Link to="/products/men/jeans">
                    Jeans
                  </Link>

                  <Link to="/products/men/trousers">
                    Trousers
                  </Link>

                  <Link to="/products/men/joggers">
                    Joggers
                  </Link>

                  <Link to="/products/men/shorts">
                    Shorts
                  </Link>

                  <Link to="/products/men/trackpants">
                    Track Pants
                  </Link>

                </div>

                <div>

                  <h4>Footwear</h4>

                  <Link to="/products/men/shoes">
                    Casual Shoes
                  </Link>

                  <Link to="/products/men/sports-shoes">
                    Sports Shoes
                  </Link>

                  <Link to="/products/men/slippers">
                    Slippers
                  </Link>

                  <Link to="/products/men/sandals">
                    Sandals
                  </Link>

                  <Link to="/products/men/boots">
                    Boots
                  </Link>

                </div>

                <div>

                  <h4>Accessories</h4>

                  <Link to="/products/men/watches">
                    Watches
                  </Link>

                  <Link to="/products/men/wallets">
                    Wallets
                  </Link>

                  <Link to="/products/men/belts">
                    Belts
                  </Link>

                  <Link to="/products/men/caps">
                    Caps
                  </Link>

                  <Link to="/products/men/backpacks">
                    Backpacks
                  </Link>

                </div>

              </div>

            )

          }

        </div>
        {/* ===========================
                WOMEN
        =========================== */}

        <div
          className="menu-item"
          onMouseEnter={() => openMenu("women")}
          onMouseLeave={closeMenu}
        >

          <NavLink to="/women">

            WOMEN

          </NavLink>

          {

            menu === "women" && (

              <div className="mega-menu">

                <div>

                  <h4>Ethnic Wear</h4>

                  <Link to="/products/women/kurtis">
                    Kurtis
                  </Link>

                  <Link to="/products/women/sarees">
                    Sarees
                  </Link>

                  <Link to="/products/women/salwar-suits">
                    Salwar Suits
                  </Link>

                  <Link to="/products/women/dupatta">
                    Dupattas
                  </Link>

                  <Link to="/products/women/lehenga">
                    Lehengas
                  </Link>

                </div>

                <div>

                  <h4>Western Wear</h4>

                  <Link to="/products/women/tops">
                    Tops
                  </Link>

                  <Link to="/products/women/dresses">
                    Dresses
                  </Link>

                  <Link to="/products/women/tshirts">
                    T-Shirts
                  </Link>

                  <Link to="/products/women/jeans">
                    Jeans
                  </Link>

                  <Link to="/products/women/jumpsuits">
                    Jumpsuits
                  </Link>

                </div>

                <div>

                  <h4>Footwear</h4>

                  <Link to="/products/women/heels">
                    Heels
                  </Link>

                  <Link to="/products/women/flats">
                    Flats
                  </Link>

                  <Link to="/products/women/sandals">
                    Sandals
                  </Link>

                  <Link to="/products/women/shoes">
                    Shoes
                  </Link>

                  <Link to="/products/women/slippers">
                    Slippers
                  </Link>

                </div>

                <div>

                  <h4>Accessories</h4>

                  <Link to="/products/women/handbags">
                    Handbags
                  </Link>

                  <Link to="/products/women/watches">
                    Watches
                  </Link>

                  <Link to="/products/women/jewellery">
                    Jewellery
                  </Link>

                  <Link to="/products/women/sunglasses">
                    Sunglasses
                  </Link>

                  <Link to="/products/women/beauty">
                    Beauty Products
                  </Link>

                </div>

              </div>

            )

          }

        </div>
        {/* ===========================
                KIDS
        =========================== */}

        <div
          className="menu-item"
          onMouseEnter={() => openMenu("kids")}
          onMouseLeave={closeMenu}
        >

          <NavLink to="/kids">

            KIDS

          </NavLink>

          {

            menu === "kids" && (

              <div className="mega-menu">

                <div>

                  <h4>Boys Clothing</h4>

                  <Link to="/products/kids/boys-tshirts">T-Shirts</Link>

                  <Link to="/products/kids/boys-shirts">Shirts</Link>

                  <Link to="/products/kids/boys-jeans">Jeans</Link>

                  <Link to="/products/kids/boys-shorts">Shorts</Link>

                  <Link to="/products/kids/boys-sets">Clothing Sets</Link>

                </div>

                <div>

                  <h4>Girls Clothing</h4>

                  <Link to="/products/kids/girls-dresses">Dresses</Link>

                  <Link to="/products/kids/girls-tops">Tops</Link>

                  <Link to="/products/kids/girls-skirts">Skirts</Link>

                  <Link to="/products/kids/girls-jeans">Jeans</Link>

                  <Link to="/products/kids/girls-frocks">Frocks</Link>

                </div>

                <div>

                  <h4>Footwear</h4>

                  <Link to="/products/kids/shoes">Shoes</Link>

                  <Link to="/products/kids/sandals">Sandals</Link>

                  <Link to="/products/kids/slippers">Slippers</Link>

                  <Link to="/products/kids/school-shoes">School Shoes</Link>

                </div>

                <div>

                  <h4>Toys & More</h4>

                  <Link to="/products/kids/toys">Toys</Link>

                  <Link to="/products/kids/bags">School Bags</Link>

                  <Link to="/products/kids/bottles">Water Bottles</Link>

                  <Link to="/products/kids/accessories">Accessories</Link>

                </div>

              </div>

            )

          }

        </div>

        {/* ===========================
                BEAUTY
        =========================== */}

        <div
          className="menu-item"
          onMouseEnter={() => openMenu("beauty")}
          onMouseLeave={closeMenu}
        >

          <NavLink to="/beauty">

            BEAUTY

          </NavLink>

          {

            menu === "beauty" && (

              <div className="mega-menu">

                <div>

                  <h4>Makeup</h4>

                  <Link to="/products/beauty/lipstick">Lipstick</Link>

                  <Link to="/products/beauty/foundation">Foundation</Link>

                  <Link to="/products/beauty/compact">Compact</Link>

                  <Link to="/products/beauty/eyeliner">Eyeliner</Link>

                </div>

                <div>

                  <h4>Skin Care</h4>

                  <Link to="/products/beauty/facewash">Face Wash</Link>

                  <Link to="/products/beauty/moisturizer">Moisturizer</Link>

                  <Link to="/products/beauty/sunscreen">Sunscreen</Link>

                  <Link to="/products/beauty/serum">Serum</Link>

                </div>

                <div>

                  <h4>Hair Care</h4>

                  <Link to="/products/beauty/shampoo">Shampoo</Link>

                  <Link to="/products/beauty/conditioner">Conditioner</Link>

                  <Link to="/products/beauty/hair-oil">Hair Oil</Link>

                  <Link to="/products/beauty/hair-mask">Hair Mask</Link>

                </div>

              </div>

            )

          }

        </div>

        {/* ===========================
           HOME & KITCHEN
        =========================== */}

        <div
          className="menu-item"
          onMouseEnter={() => openMenu("home")}
          onMouseLeave={closeMenu}
        >

          <NavLink to="/home-kitchen">

            HOME & KITCHEN

          </NavLink>

          {

            menu === "home" && (

              <div className="mega-menu">

                <div>

                  <h4>Home Decor</h4>

                  <Link to="/products/home/lamps">Lamps</Link>

                  <Link to="/products/home/clocks">Wall Clocks</Link>

                  <Link to="/products/home/paintings">Paintings</Link>

                  <Link to="/products/home/showpieces">Showpieces</Link>

                </div>

                <div>

                  <h4>Kitchen</h4>

                  <Link to="/products/home/cookware">Cookware</Link>

                  <Link to="/products/home/storage">Storage</Link>

                  <Link to="/products/home/bottles">Bottles</Link>

                  <Link to="/products/home/dinner-set">Dinner Set</Link>

                </div>

                <div>

                  <h4>Furniture</h4>

                  <Link to="/products/home/chairs">Chairs</Link>

                  <Link to="/products/home/tables">Tables</Link>

                  <Link to="/products/home/sofas">Sofas</Link>

                  <Link to="/products/home/beds">Beds</Link>

                </div>

              </div>

            )

          }

        </div>
      </nav>

    </>

  );

};

export default Navbar;