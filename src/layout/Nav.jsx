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
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SearchBar from "../components/nav/SearchBar";
import { categories, NavData } from "../data/nav/data";
import SignUp from "../components/auth/SignUp";
import { logOut } from "../store/authSlice";
import toast from "react-hot-toast";

const Nav = () => {
  const dispatch = useDispatch();
  const { token, data } = useSelector((state) => state.auth);

  const role = token ? data?.role : "guest";

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleLogout = () => {
    dispatch(logOut());
    toast.success("Logged out successfully");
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
            <div className="hidden lg:flex items-center gap-6">
              {/* CATEGORIES */}
              <div className="relative">
                <button
                  onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                  onBlur={() =>
                    setTimeout(() => setIsCategoriesOpen(false), 150)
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
                      .filter((cat) => cat.visible.includes(role))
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
              {!token ? (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="hidden sm:flex items-center gap-2 hover:text-primary"
                >
                  <User className="h-5 w-5" />
                  <span className="font-medium">Account</span>
                </button>
              ) : (
                <button
                  onClick={handleLogout}
                  className="hidden sm:flex items-center gap-2 hover:text-red-600"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="font-medium">Logout</span>
                </button>
              )}

              <Link to="/cart" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-green-600 text-xs text-white flex items-center justify-center">
                  0
                </span>
              </Link>

              <Link to="/wishlist" className="relative">
                <Heart className="h-5 w-5" />
                <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-red-600 text-xs text-white flex items-center justify-center">
                  0
                </span>
              </Link>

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
              <div>
                <p className="font-semibold text-sm mb-2">Categories</p>
                {categories
                  .filter((cat) => cat.visible.includes(role))
                  .map((category) => (
                    <Link
                      key={category.id}
                      to={category.path}
                      className="block py-2"
                    >
                      {category.title}
                    </Link>
                  ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                {NavData.filter((item) =>
                  item.visible.includes(role)
                ).map((item) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    className="block py-2 font-medium"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>

              <div className="border-t pt-4">
                {!token ? (
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="flex items-center gap-2"
                  >
                    <User className="h-5 w-5" />
                    <span className="font-medium">Account</span>
                  </button>
                ) : (
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-red-600"
                  >
                    <LogOut className="h-5 w-5" />
                    <span className="font-medium">Logout</span>
                  </button>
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
