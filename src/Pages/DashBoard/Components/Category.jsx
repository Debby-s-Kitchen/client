import { useState } from "react";
import CategoryTab from "../../../Components/Menu/CategoryTab";
import MenuGrid from "../../../Components/Menu/MenuGrid";
import { useAddFood } from "../../../Components/Store/UseAddFood";

const Category = () => {
  const MenuData = useAddFood((state) => state.MenuData);
  const searchTerm = useAddFood((state) => state.searchTerm);
  const derivedCategories = [...new Set(MenuData.map((item) => item.category))];
  const categories = ["All", ...derivedCategories];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categoryFiltered =
    selectedCategory === "All"
      ? MenuData
      : MenuData.filter((product) => product.category === selectedCategory);

  const filteredProducts = categoryFiltered.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  );
  return (
    <div className="p-4 xl:p-8">
      <CategoryTab
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      {filteredProducts.length === 0 ? (
        <p className="text-gray-500 mt-6">No food found for "{searchTerm}"</p>
      ) : (
        <MenuGrid MenuData={filteredProducts} />
      )}
    </div>
  );
};

export default Category;
