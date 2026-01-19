import { useState } from "react";
import { Search } from "lucide-react";

const SearchBar = () => {
  const [text, setText] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(text);
    setText("");
  };

  return (
    <form
      onSubmit={(e) => {
        submitHandler(e);
      }}
      className="w-full"
    >
      <div className="relative w-full py-3">
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
          placeholder="Search Product"
          className="w-full bg-search border border-border rounded-full py-2.5 px-4 pr-12 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
        />

        <button
          type="submit"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
