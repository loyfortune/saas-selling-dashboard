import { RiFileCheckLine } from "react-icons/ri"

const InnerTable = () => {
  return (
    <section className="border bg-white w-full
    rounded-[10px] border-[#E9EFF4] flex flex-col h-full
    dark:border-none dark:bg-gray-900">
    <table className="table-auto w-full
    border-separate border-spacing-0">
      <thead>
        <tr className="bg-[#E4E5FF] w-full text-[#5D5FEF]
          text-sm">
          <th className="px-3 py-2 text-left font-normal">
            Lp.
          </th>
          <th className="px-3 py-2 text-left font-normal">
            Nazwa
          </th>
          <th className="px-3 py-2 text-left font-normal">
            Kod
          </th>
          <th className="px-3 py-2 text-left font-normal">
            ilość
          </th>
          <th className="px-3 py-2 text-left font-normal">
            Wartość netto
          </th>
          <th className="px-3 py-2 text-left font-normal">
            Wartość brutto
          </th>
        </tr>
      </thead>
      <tbody>
        <tr className="text-[#3A3A49] text-sm w-full
        dark:text-white">
          <td className="p-3">1</td>
          <td className="p-3 whitespace-nowrap">
            M5HybcidGLASSBacterio
          </td>
          <td className="p-3 whitespace-nowrap">
            TRANSPORT
          </td>
          <td className="p-3">
            2
          </td>
          <td className="p-3 whitespace-nowrap">
            305.99 PLN
          </td>
          <td className="p-3 whitespace-nowrap">
            376.37 PLN
          </td>
        </tr>
        <tr className="text-[#3A3A49] text-sm w-full
        dark:text-white">
          <td className="p-3">2</td>
          <td className="p-3 whitespace-nowrap">
            Tranzport
          </td>
          <td className="p-3 whitespace-nowrap">
            TRANSPORT
          </td>
          <td className="p-3">
            1
          </td>
          <td className="p-3 whitespace-nowrap">
            305.99 PLN
          </td>
          <td className="p-3 whitespace-nowrap">
            376.37 PLN
          </td>
        </tr>
      </tbody>
    </table>
    <button className="ml-auto mt-10 rounded-[7px] text-white
      text-sm flex items-center justify-between p-2.5 gap-2
      font-normal bg-[#5D5FEF] self-end whitespace-nowrap
      mb-4 mr-4">
        <RiFileCheckLine />
        <span>Wyświetl proformę</span>
      </button>
   </section> 
  )
}

export default InnerTable