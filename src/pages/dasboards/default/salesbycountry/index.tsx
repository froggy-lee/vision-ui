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
      <div className="overflow-x-auto my-4 p-5 bg-[#121445] rounded-2xl">
        <table className="min-w-full">
          <tbody>
            {data.map((item) => {
              return (
                <tr key={item.id}>
                  <td>
                    <span>Country:</span>
                    <br />
                    <span>{item.name} </span>
                  </td>
                  <td className="text-center">
                    <span>Sales:</span>
                    <br />
                    <span>{item.sales}</span>
                  </td>
                  <td className="text-center">
                    <span>Value:</span>
                    <br />
                    <span>{item.value}</span>
                  </td>
                  <td className="text-center">
                    <span>Bounce:</span>
                    <br />
                    <span>{item.bounce}</span>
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
