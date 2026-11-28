import Image from "next/image"
import folder1 from '@/public/folder icon.png';
import folder2 from '@/public/folder icon (1).png';
import folder3 from '@/public/folder icon (2).png';
import folder4 from '@/public/folder icon (3).png';
import folder5 from '@/public/folder icon (4).png';
import { PiPencilSimpleLineFill } from "react-icons/pi";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaTrash } from "react-icons/fa6";
import { LuArrowUpDown } from "react-icons/lu";
import InnerTable from "./InnerTable";

const Table = () => {
  return (
    <table className='bg-transparent table-auto w-full mt-8
     min-w-262.5 border-separate border-spacing-0'>
      <thead>
        <tr className="text-gray-400 font-normal text-sm
        dark:text-gray-300">
          <th className="w-10"></th>

          <th className="px-3 text-left font-normal">
            Status
           </th>

          <th className="px-3 text-left font-normal">
                Data zamówienia <LuArrowUpDown size={10} className="inline text-indigo-500" />
          </th>

          <th className="px-3 text-left font-normal">
            Data realizacji <LuArrowUpDown size={10} className="inline text-indigo-500" />
          </th>

          <th className="px-3 text-left font-normal">
            Nr
          </th>

          <th className="px-3 text-left font-normal">
            Dokument
          </th>

          <th className="px-3 text-left font-normal">
            Data płatności <LuArrowUpDown size={10} className="inline text-indigo-500" />
          </th>

          <th className="px-3 text-left font-normal">
            Wartość netto/brutto
          </th>

          <th className="px-2 text-center font-normal">
            Ściągnij
          </th>

          <th className="px-2 text-center font-normal">
            Edytuj
          </th>

          <th className="px-2 text-center font-normal">
            Usuń
          </th>

          <th className="px-2 text-center font-normal">
            Szczegóły
          </th>
        </tr>
      </thead>
      <tbody>
        <tr className="text-gray-600 text-sm
        dark:text-white">
          <td className="w-11.25 min-w-11.25 px-2 py-3">
            <Image
              src={folder1}
              width={27}
              height={25}
              alt="Folder"
              className="w-6.75 h-6.25 max-w-none"/>
          </td>
            <td className="p-3 text-amber-500 border-y
            border-gray-200 rounded-l-[5px] border-l
            dark:border-gray-500">
              Potwierdzone
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              21-03-2022
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              23-03-2022
            </td>

            <td className="p-3 border-y
            border-y-gray-200 dark:border-gray-500">
              1596
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              PROFORMA/7/03/2022
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              21-03-2022
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              305.99/376.37PLN
            </td>

            <td className="px-2 py-3 border-y
            border-y-gray-200 dark:border-gray-500">
              <button className="bg-indigo-500 text-white rounded-md px-3 py-2 shadow-sm hover:bg-indigo-600">
                Ściągnij
              </button>
            </td>

            <td className="px-2 py-3 text-center border-y
            border-y-gray-200 dark:border-gray-500">
              <button className="bg-indigo-50 text-indigo-500
              rounded-full p-2 dark:bg-indigo-50/20">
                <PiPencilSimpleLineFill size={11} />
              </button>
            </td>

            <td className="px-2 py-3 text-center border-y
            border-y-gray-200 dark:border-gray-500">
              <button className="bg-red-50 text-red-500
              rounded-full p-2 dark:bg-indigo-50/20">
                <FaTrash size={11} />
              </button>
            </td>

            <td className="px-2 py-3 text-center border-y
            border-gray-200 rounded-r-[5px] border-r
            dark:border-gray-500">
              <button className="text-gray-400
              dark:text-white">
                <BsThreeDotsVertical size={16} />
              </button>
            </td>
        </tr>
        <tr aria-hidden="true">
         <td colSpan={12} className="h-4 p-0 border-0"></td>
        </tr>
        <tr className="text-gray-600 text-sm
        dark:text-white">
          <td className="w-11.25 min-w-11.25 px-2 py-3">
            <Image
              src={folder2}
              width={27}
              height={25}
              alt="Folder"
              className="w-6.75 h-6.25 max-w-none"/>
          </td>
            <td className="p-3 text-amber-500 border-y
            border-gray-200 rounded-l-[5px] border-l
            dark:border-gray-500">
              Potwierdzone
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              21-03-2022
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              22-03-2022
            </td>

            <td className="p-3 border-y
            border-y-gray-200 dark:border-gray-500">
              1595
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              PROFORMA/7/03/2022
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              21-03-2022
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              305.99/376.37PLN
            </td>

            <td className="px-2 py-3 border-y
            border-y-gray-200 dark:border-gray-500">
              <button className="bg-indigo-500 text-white rounded-md px-3 py-2 shadow-sm hover:bg-indigo-600">
                Ściągnij
              </button>
            </td>

            <td className="px-2 py-3 text-center border-y
            border-y-gray-200 dark:border-gray-500">
              <button className="bg-indigo-50 text-indigo-500
              rounded-full p-2 dark:bg-indigo-50/20">
                <PiPencilSimpleLineFill size={11} />
              </button>
            </td>

            <td className="px-2 py-3 text-center border-y
            border-y-gray-200 dark:border-gray-500">
              <button className="bg-red-50 text-red-500
              rounded-full p-2 dark:bg-indigo-50/20">
                <FaTrash size={11} />
              </button>
            </td>

            <td className="px-2 py-3 text-center border-y
            border-gray-200 rounded-r-[5px] border-r
            dark:border-gray-500">
              <button className="text-gray-400
              dark:text-white">
                <BsThreeDotsVertical size={16} />
              </button>
            </td>
        </tr>
        <tr aria-hidden="true">
         <td colSpan={12} className="h-4 p-0 border-0"></td>
        </tr>
        <tr className="text-white text-sm relative">
          <td className="w-11.25 min-w-11.25 px-2 py-3">
            <Image
              src={folder3}
              width={27}
              height={25}
              alt="Folder"
              className="w-6.75 h-6.25 max-w-none"/>
          </td>
            <td className="p-3 rounded-l-[5px] z-25
            bg-[#5D5FEF]">
              Potwierdzone
            </td>

            <td className="p-3 whitespace-nowrap z-25
            bg-[#5D5FEF]">
              21-03-2022
            </td>

            <td className="p-3 whitespace-nowrap z-25
            bg-[#5D5FEF]">
              22-03-2022
            </td>

            <td className="p-3 bg-[#5D5FEF] z-25">
              1594
            </td>

            <td className="p-3 whitespace-nowrap bg-[#5D5FEF] z-25">
              PROFORMA/7/03/2022
            </td>

            <td className="p-3 whitespace-nowrap bg-[#5D5FEF] z-25">
              21-03-2022
            </td>

            <td className="p-3 whitespace-nowrap bg-[#5D5FEF] z-25">
              305.99/376.37PLN
            </td>

            <td className="px-2 py-3 bg-[#5D5FEF] z-25">
              <button className="text-indigo-500 bg-white
              rounded-md px-3 py-2 shadow-sm">
                Ściągnij
              </button>
            </td>

            <td className="px-2 py-3 text-center bg-[#5D5FEF]
            z-25">
              <button className="bg-indigo-50/13 text-white rounded-full p-2">
                <PiPencilSimpleLineFill size={11} />
              </button>
            </td>

            <td className="px-2 py-3 text-center bg-[#5D5FEF]
            z-25">
              <button className="bg-indigo-50/13 text-white
              rounded-full p-2">
                <FaTrash size={11} />
              </button>
            </td>

            <td className="px-2 py-3 text-center bg-[#5D5FEF]
            rounded-r-[5px] z-25">
              <button className="text-white">
                <BsThreeDotsVertical size={16} />
              </button>
            </td>
        </tr>    
        <tr>
          <td colSpan={12} className="p-0 pl-11 border-0">
            <div className="w-full">
              <InnerTable />
            </div>
          </td>
        </tr>
        <tr aria-hidden="true">
          <td colSpan={12} className="h-4 p-0 border-0"></td>
        </tr>
        <tr className="text-gray-600 text-sm
        dark:text-white">
          <td className="w-11.25 min-w-11.25 px-2 py-3">
            <Image
              src={folder4}
              width={27}
              height={25}
              alt="Folder"
              className="w-6.75 h-6.25 max-w-none"/>
          </td>
            <td className="p-3 text-[#26B144] border-y
            border-gray-200 rounded-l-[5px] border-l
            dark:border-gray-500">
              Wysłane
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              08-03-2022
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              09-03-2022
            </td>

            <td className="p-3 border-y
            border-y-gray-200 dark:border-gray-500">
              1593
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              PROFORMA/7/03/2022
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              21-03-2022
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              305.99/376.37PLN
            </td>

            <td className="px-2 py-3 border-y
            border-y-gray-200 dark:border-gray-500">
              <button className="bg-indigo-500 text-white rounded-md px-3 py-2 shadow-sm hover:bg-indigo-600">
                Ściągnij
              </button>
            </td>

            <td className="px-2 py-3 text-center border-y
            border-y-gray-200 dark:border-gray-500">
              <button className="bg-indigo-50 text-indigo-500
              rounded-full p-2 dark:bg-indigo-50/20">
                <PiPencilSimpleLineFill size={11} />
              </button>
            </td>

            <td className="px-2 py-3 text-center border-y
            border-y-gray-200 dark:border-gray-500">
              <button className="bg-red-50 text-red-500
              rounded-full p-2 dark:bg-indigo-50/20">
                <FaTrash size={11} />
              </button>
            </td>

            <td className="px-2 py-3 text-center border-y
            border-gray-200 rounded-r-[5px] border-r
            dark:border-gray-500">
              <button className="text-gray-400
              dark:text-white">
                <BsThreeDotsVertical size={16} />
              </button>
            </td>
        </tr>
        <tr aria-hidden="true">
          <td colSpan={12} className="h-4 p-0 border-0"></td>
        </tr>
        <tr className="text-gray-600 text-sm
        dark:text-white">
          <td className="w-11.25 min-w-11.25 px-2 py-3">
            <Image
              src={folder5}
              width={27}
              height={25}
              alt="Folder"
              className="w-6.75 h-6.25 max-w-none"/>
          </td>
            <td className="p-3 text-[#26B144] border-y
            border-gray-200 rounded-l-[5px] border-l
            dark:border-gray-500">
              Wysłane
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              08-03-2022
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              10-03-2022
            </td>

            <td className="p-3 border-y
            border-y-gray-200 dark:border-gray-500">
              1592
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              PROFORMA/7/03/2022
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              21-03-2022
            </td>

            <td className="p-3 whitespace-nowrap border-y
            border-y-gray-200 dark:border-gray-500">
              305.99/376.37PLN
            </td>

            <td className="px-2 py-3 border-y
            border-y-gray-200 dark:border-gray-500">
              <button className="bg-indigo-500 text-white rounded-md px-3 py-2 shadow-sm hover:bg-indigo-600">
                Ściągnij
              </button>
            </td>

            <td className="px-2 py-3 text-center border-y
            border-y-gray-200 dark:border-gray-500">
              <button className="bg-indigo-50 text-indigo-500
              rounded-full p-2 dark:bg-indigo-50/20">
                <PiPencilSimpleLineFill size={11} />
              </button>
            </td>

            <td className="px-2 py-3 text-center border-y
            border-y-gray-200 dark:border-gray-500">
              <button className="bg-red-50 text-red-500
              rounded-full p-2 dark:bg-indigo-50/20">
                <FaTrash size={11} />
              </button>
            </td>

            <td className="px-2 py-3 text-center border-y
            border-gray-200 rounded-r-[5px] border-r
            dark:border-gray-500">
              <button className="text-gray-400
              dark:text-white">
                <BsThreeDotsVertical size={16} />
              </button>
            </td>
        </tr>
      </tbody>
    </table>
  )
}

export default Table