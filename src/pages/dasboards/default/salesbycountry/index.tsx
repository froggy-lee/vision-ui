import { useState } from "react";

type Country = {
  id: number;
  flag: any;
  name: string;
  sales: number;
  value: number;
  bounce: number;
};
const defaultData: Country[] = [
  {
    id: 1,
    flag: "",
    name: "United State",
    sales: 2500,
    value: 230900,
    bounce: 29.9,
  },
  {
    id: 2,
    flag: "",
    name: "Germany",
    sales: 1500,
    value: 440900,
    bounce: 20.9,
  },
  {
    id: 3,
    flag: "",
    name: "Great Britain",
    sales: 1200,
    value: 210900,
    bounce: 23.0,
  },
  {
    id: 4,
    flag: "",
    name: "Brazil",
    sales: 2500,
    value: 230900,
    bounce: 29.9,
  },
];

function SalesByCountry() {
  const [data, setData] = useState(defaultData);
  return (
    <>
      <div className="overflow-x-auto my-8 p-5 bg-[rgb(18,20,69,0.5)] rounded-2xl">
        <table className="min-w-full">
          <h1 className="text-xl">Sale by Country</h1>
          <tbody>
            {data.map((item) => {
              return (
                <tr
                  key={item.id}
                  className="border-b-2 border-gray-500 my-3 font-bold"
                >
                  <td className="p-3">
                    <span className="text-xs text-gray-400">Country:</span>
                    <br />
                    <span className="font-bold">{item.name} </span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-xs text-gray-400">Sales:</span>
                    <br />
                    <span className="font-bold">{item.sales}</span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-xs text-gray-400">Value:</span>
                    <br />
                    <span className="font-bold">{item.value}</span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-xs text-gray-400">Bounce:</span>
                    <br />
                    <span className="font-bold">{item.bounce}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default SalesByCountry;
