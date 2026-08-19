import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Doughnut } from "react-chartjs-2";
import { BarChart3 } from "lucide-react";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function TaskChart({ tasks }) {

  const completed = tasks.filter(
    task => task.completed
  ).length;

  const pending = tasks.filter(
    task => !task.completed
  ).length;

  const high = tasks.filter(
    task => task.priority === "Alta"
  ).length;

  const medium = tasks.filter(
    task => task.priority === "Media"
  ).length;

  const low = tasks.filter(
    task => task.priority === "Baja"
  ).length;

  const personal = tasks.filter(
    task => task.category === "Personal"
  ).length;

  const trabajo = tasks.filter(
    task => task.category === "Trabajo"
  ).length;

  const escuela = tasks.filter(
    task => task.category === "Escuela"
  ).length;

  const programacion = tasks.filter(
    task => task.category === "Programación"
  ).length;


  const data = {
    labels: [
      "Completadas",
      "Pendientes"
    ],

    datasets: [
      {
        data: [
          completed,
          pending
        ],

        backgroundColor: [
          "#22c55e",
          "#facc15"
        ],

        borderWidth: 2
      }
    ]
  };


  const priorityData = {
    labels: [
      "Alta",
      "Media",
      "Baja"
    ],

    datasets: [
      {
        data: [
          high,
          medium,
          low
        ],

        backgroundColor: [
          "#ef4444",
          "#facc15",
          "#22c55e"
        ],

        borderWidth: 2
      }
    ]
  };

  const categoryData = {
  labels: [
    "Personal",
    "Trabajo",
    "Escuela",
    "Programación"
  ],

  datasets: [
    {
      data: [
        personal,
        trabajo,
        escuela,
        programacion
      ],

      backgroundColor: [
        "#3b82f6",
        "#a855f7",
        "#f97316",
        "#14b8a6"
      ],

      borderWidth: 2
    }
  ]
};


  return (

    <div
      className="
      bg-slate-900
      p-6
      rounded-2xl
      border border-slate-800
      max-w-5xl
      mx-auto
      "
    >

      <h2 className="text-2xl font-bold mb-6">
        <BarChart3 className="inline mr-1" /> Estado de tareas
      </h2>


      <div className="grid md:grid-cols-3 gap-8">


        {/* Grafica Estado */}

        <div>

          <h3 className="text-center font-bold mb-4">
            Estado
          </h3>


          <div className="w-64 h-64 mx-auto">

            <Doughnut
              data={data}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                cutout: "80%"
              }}
            />

          </div>

        </div>



        {/* Grafica Prioridades */}

        <div>

          <h3 className="text-center font-bold mb-4">
            Prioridades
          </h3>


          <div className="w-64 h-64 mx-auto">

            <Doughnut
              data={priorityData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                cutout: "80%"
              }}
            />

          </div>

        </div>
        <div>

        <h3 className="text-center font-bold mb-4">
          Categorías
        </h3>

        <div className="w-64 h-64 mx-auto">

          <Doughnut
            data={categoryData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              cutout: "80%"
            }}
          />

  </div>

</div>


      </div>


    </div>

  );

}

export default TaskChart;