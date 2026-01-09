import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "top" as const,
    },
    title: {
      display: false,
      text: "Chart.js Bar Chart",
    },
  },
};

const labels = ["January", "February", "March", "April", "May", "June", "July"];
const dataChart = [432, 123, 213, 56, 222, 325, 145];

export const data = {
  labels,
  datasets: [
    {
      label: "Dataset 1",
      data: dataChart,
      backgroundColor: "rgb(255, 255, 255)",
      barPercentage: 0.1,
    },
  ],
};

function Charts() {
  return (
    <>
      <div>
        <Bar options={options} data={data} />;
      </div>
    </>
  );
}

export default Charts;
