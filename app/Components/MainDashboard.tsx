import { IoIosArrowDown } from "react-icons/io";
import Table from "./Table";
import { AiOutlineCalendar, AiOutlineSwapRight } from "react-icons/ai";
import { CiSearch } from "react-icons/ci";
import { FiFilter } from "react-icons/fi";
import { MdArrowLeft, MdArrowRight } from "react-icons/md";

const MainDashboard = () => {
  return (
    <main
      className="bg-white dark:bg-gray-800
    rounded-[22px] p-5"
    >
      <h1
        className="text-3xl font-bold text-[#5D5FEF]
      mb-5"
      >
        Zamówienia
      </h1>
      <section className="md:flex items-center justify-between hidden">
        <div className="flex items-center gap-2">
          <div
            className="flex items-center py-1.5 px-2
              border rounded-lg border-gray-300 text-sm
              text-[#7879f1] justify-between mr-1
              dark:border-gray-500"
          >
            Satus
            <IoIosArrowDown />
          </div>
          <div
            className="flex items-center py-1.5 px-2
              border rounded-lg border-gray-300 text-sm
              text-[#878790] gap-1 ml-1 dark:border-gray-500
              dark:text-gray-400"
          >
            Data Zamówienia
            <AiOutlineCalendar />
          </div>
          <AiOutlineSwapRight />
          <div
            className="flex items-center py-1.5 px-2
              border rounded-lg border-gray-300 text-sm
              text-[#878790] gap-1 mr-1 dark:border-gray-500
              dark:text-gray-400"
          >
            Dota reclizacji
            <AiOutlineCalendar />
          </div>
          <div
            className="flex items-center py-1.5 px-2
              border rounded-lg border-gray-300 text-sm
              text-[#878790] gap-2 dark:border-gray-500
              dark:text-gray-400"
          >
            <CiSearch className="text-xl" />
            <input
              type="text"
              className="outline-none w-full text-gray-400
                placeholder:text-[#878790]"
              placeholder="Nr zamówienia"
            />
          </div>
        </div>
        <button
          className="p-1.5 bg-[#5D5FEF] rounded-lg
            text-sm font-medium text-white flex items-center
            gap-1 ml-auto"
        >
          <FiFilter className="text-lg" />
          Filtruj
        </button>
      </section>
      <section
        className="flex flex-col md:flex-row gap-3
      md:items-center md:justify-between md:hidden"
      >
        <div className="flex items-center gap-2">
          <div
            className="flex items-center py-1.5 px-2
              border rounded-lg border-gray-300 text-sm
              text-[#7879f1] justify-between mr-1
              dark:border-gray-500"
          >
            Satus
            <IoIosArrowDown />
          </div>
          <div
            className="flex items-center py-1.5 px-2
              border rounded-lg border-gray-300 text-sm
              text-[#878790] gap-1 ml-1 dark:border-gray-500
              dark:text-gray-400"
          >
            Data Zamówienia
            <AiOutlineCalendar />
          </div>
          <AiOutlineSwapRight />
          <div
            className="flex items-center py-1.5 px-2
              border rounded-lg border-gray-300 text-sm
              text-[#878790] gap-1 mr-1 dark:border-gray-500
              dark:text-gray-400"
          >
            Dota reclizacji
            <AiOutlineCalendar />
          </div>
        </div>
        <div className="flex items-center w-full justify-between">
          <div
            className="flex items-center py-1.5 px-2
              border rounded-lg border-gray-300 text-sm
              text-[#878790] gap-2 dark:border-gray-500
              dark:text-gray-400"
          >
            <CiSearch className="text-xl" />
            <input
              type="text"
              className="outline-none w-full text-gray-400
                placeholder:text-[#878790]"
              placeholder="Nr zamówienia"
            />
          </div>
          <button
            className="p-1.5 bg-[#5D5FEF] rounded-lg
            text-sm font-medium text-white flex items-center
            gap-1 ml-auto"
          >
            <FiFilter className="text-lg" />
            Filtruj
          </button>
        </div>
      </section>
      <div className="py-2 overflow-x-auto scrollbar-none">
        <div
          className="inline-block align-middle
        w-full min-w-175 xl:min-w-screen"
        >
          <Table />
        </div>
      </div>

      <div
        className="flex items-center justify-between mt-8
           text-gray-800 font-normal mx-auto max-w-2xs
           dark:text-white"
      >
        <span>Page</span>
        <div className="flex items-center gap-4">
          <MdArrowLeft className="text-[#5D5FEF]" />
          <span
            className="w-6 h-6 rounded-full text-white
              text-center bg-[#5D5FEF]"
          >
            1
          </span>
          <MdArrowRight className="text-[#5D5FEF]" />
        </div>
        <span className="px-3 py-1 relative border-b border-b-[#A5A6F6]">
          30
          <i className="absolute top-0 -right-2 text-[#A5A6F6]">
            <IoIosArrowDown />
          </i>
        </span>
      </div>
    </main>
  );
};

export default MainDashboard;
