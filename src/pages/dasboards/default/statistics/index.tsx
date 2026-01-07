import { FaWallet } from "react-icons/fa6";
import { IoDocumentText } from "react-icons/io5";
import { TbWorld } from "react-icons/tb";
import { FaCartShopping } from "react-icons/fa6";

function Statistic() {
  return (
    <>
      <div className="md:grid grid-cols-2 gap-6">
        <div className="flex justify-between p-5 mt-5 md:mt-0 bg-[#121445] rounded-xl">
          <div className="font-bold">
            <div className="text-xs text-gray-400">Today's Money</div>
            <div className="text-white text-xl">
              $53,000
              <span className="text-sm text-green-700 ms-1">+55%</span>
            </div>
          </div>
          <div className="flex justify-center items-center px-4 py-2 bg-[#0075ff] rounded-2xl cursor-pointer">
            <FaWallet className="text-white" />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center p-5 mt-5 md:mt-0 bg-[#121445] rounded-xl text-white font-bold ">
            <div>
              <div className="text-xs text-gray-400">New Clients</div>
              <div className="text-xl">
                +3,462
                <span className="text-sm text-red-700 ms-1">-5%</span>
              </div>
            </div>
            <div className="cursor-pointer p-3 px-4 bg-[#0075ff] rounded-2xl">
              <IoDocumentText className="text-xl" />
            </div>
          </div>
        </div>

        <div className="flex justify-between p-5 mt-5 md:mt-0 bg-[#121445] rounded-xl">
          <div className="font-bold">
            <div className="text-xs text-gray-400">Today's Users</div>
            <div className="text-white text-xl">
              $53,000
              <span className="text-sm text-green-700 ms-1">+3%</span>
            </div>
          </div>
          <div className="flex justify-center items-center px-4 py-2 bg-[#0075ff] rounded-2xl cursor-pointer">
            <TbWorld className="text-white text-xl" />
          </div>
        </div>

        <div className="flex justify-between p-5 mt-5 md:mt-0 bg-[#121445] rounded-xl">
          <div className="font-bold">
            <div className="text-xs text-gray-400">Sales</div>
            <div className="text-white text-xl">
              $103,420
              <span className="text-sm text-green-700 ms-1">+5%</span>
            </div>
          </div>
          <div className="flex justify-center items-center px-4 py-2 bg-[#0075ff] rounded-2xl cursor-pointer">
            <FaCartShopping className="text-white text-xl" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Statistic;
