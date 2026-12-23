import Input from "../../Components/UI/Input";
import { CiSearch } from "react-icons/ci";
import { useAddFood } from "../../Components/Store/UseAddFood";

const Search = () => {
  const searchTerm = useAddFood((state) => state.searchTerm);
  const setSearchTerm = useAddFood((state) => state.setSearchTerm);

  return (
    <div className=" items-center  justify-center ">
      <div className="relative items-center flex rounded-full">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 pt-1.5">
          <CiSearch className="text-gray-500" />
        </div>

        <Input
          placeholder="what would you like to order today?"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-92 xl:w-99 md:w-90 bg-gray-200 xl:border-none md:border-none border-amber-400  rounded-xl ps-8 "
        />
      </div>
    </div>
  );
};

export default Search;
