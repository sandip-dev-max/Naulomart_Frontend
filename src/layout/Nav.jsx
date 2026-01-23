import { useState } from "react";
import {
  Heart,
  User,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SearchBar from "../components/nav/SearchBar";
import { categories, NavData, accountData } from "../data/nav/data";
import SignUp from "../components/auth/SignUp";
import { logOut } from "../store/authSlice";
import toast from "react-hot-toast";

const Nav = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // AUTH
  const { token, data } = useSelector((state) => state.auth);
  const role = token ? data?.role : "guest";

  // CART
  const { items = [] } = useSelector((state) => state.cart);
  const cartCount = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // UI STATE
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleLogout = () => {
    dispatch(logOut());
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-[#fefee3] shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-4">
            {/* LOGO */}
            <Link to="/" className="flex items-center">
              <img
                src="/logo1.png"
                alt="NauloMart Logo"
                className="h-20 w-auto object-contain"
              />
            </Link>

            {/* DESKTOP MENU */}
            <div className="hidden lg:flex items-center gap-9">
              {/* CATEGORIES */}
              <div className="relative">
                <button
                  onClick={() =>
                    setIsCategoriesOpen(!isCategoriesOpen)
                  }
                  onBlur={() =>
                    setTimeout(
                      () => setIsCategoriesOpen(false),
                      150
                    )
                  }
                  className="flex items-center gap-1 font-medium"
                >
                  Categories
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      isCategoriesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isCategoriesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                    {categories
                      .filter((cat) =>
                        cat.visible.includes(role)
                      )
                      .map((category) => (
                        <Link
                          key={category.id}
                          to={category.path}
                          className="block px-4 py-2 hover:bg-gray-100"
                        >
                          {category.title}
                        </Link>
                      ))}
                  </div>
                )}
              </div>

              {/* NAV LINKS */}
              {NavData.filter((item) =>
                item.visible.includes(role)
              ).map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className="font-medium hover:text-primary"
                >
                  {item.title}
                </Link>
              ))}
            </div>

            {/* SEARCH */}
            <div className="hidden md:flex flex-1 max-w-md">
              <SearchBar />
            </div>

            {/* RIGHT ICONS */}
            <div className="flex items-center gap-6">
              {/* ACCOUNT */}
              <div className="relative hidden sm:block">
                <button
                  onClick={() => {
                    if (!token) {
                      setShowAuthModal(true);
                    } else {
                      setIsAccountOpen(!isAccountOpen);
                    }
                  }}
                  onBlur={() =>
                    setTimeout(
                      () => setIsAccountOpen(false),
                      150
                    )
                  }
                  className="flex items-center gap-2 font-medium hover:text-primary"
                >
                  <User className="h-5 w-5" />
                  <span>Account</span>
                  {token && (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>

                {token && isAccountOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-lg py-2 z-50">
                    {accountData
                      .filter((item) =>
                        item.visible.includes(role)
                      )
                      .map((item) =>
                        item.title === "Logout" ? (
                          <button
                            key={item.id}
                            onClick={() => {
                              handleLogout();
                              setIsAccountOpen(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                          >
                            Logout
                          </button>
                        ) : (
                          <Link
                            key={item.id}
                            to={item.path}
                            className="block px-4 py-2 hover:bg-gray-100"
                            onClick={() =>
                              setIsAccountOpen(false)
                            }
                          >
                            {item.title}
                          </Link>
                        )
                      )}
                  </div>
                )}
              </div>

              {/* CART */}
              <Link to="/cart" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-green-600 text-xs text-white flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* MOBILE MENU */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden"
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          {/* MOBILE SEARCH */}
          <div className="md:hidden mt-3">
            <SearchBar />
          </div>

          {/* MOBILE MENU */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 border-t pt-4 space-y-4">
              <p className="font-semibold text-sm">
                Categories
              </p>

              {categories
                .filter((cat) =>
                  cat.visible.includes(role)
                )
                .map((category) => (
                  <Link
                    key={category.id}
                    to={category.path}
                    className="block py-2"
                    onClick={() =>
                      setIsMenuOpen(false)
                    }
                  >
                    {category.title}
                  </Link>
                ))}

              <div className="border-t pt-4">
                {NavData.filter((item) =>
                  item.visible.includes(role)
                ).map((item) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    className="block py-2 font-medium"
                    onClick={() =>
                      setIsMenuOpen(false)
                    }
                  >
                    {item.title}
                  </Link>
                ))}
              </div>

              <div className="border-t pt-4">
                {!token ? (
                  <button
                    onClick={() => {
                      setShowAuthModal(true);
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-2"
                  >
                    <User className="h-5 w-5" />
                    <span>Login / Signup</span>
                  </button>
                ) : (
                  <>
                    {accountData
                      .filter((item) =>
                        item.visible.includes(role)
                      )
                      .map((item) =>
                        item.title === "Logout" ? (
                          <button
                            key={item.id}
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-red-600 mt-2"
                          >
                            <LogOut className="h-5 w-5" />
                            <span>Logout</span>
                          </button>
                        ) : (
                          <Link
                            key={item.id}
                            to={item.path}
                            className="block py-2 font-medium"
                            onClick={() =>
                              setIsMenuOpen(false)
                            }
                          >
                            {item.title}
                          </Link>
                        )
                      )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {showAuthModal && (
        <SignUp onClose={() => setShowAuthModal(false)} />
      )}
    </>
  );
};

export default Nav;
