import {Chart, Highcharts} from "@highcharts/react";

import type { LineChartProps } from './types'
import type {HighchartsOptionsType} from "@highcharts/react/Highcharts";

const WEEK_DAYS_RU = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export function LineChart({ data }: LineChartProps) {
  const dots = data.values.map((item) => Object.values(item).reduce((acc, cur) => acc + cur), 0);

  const options: HighchartsOptionsType = {
    legend: {
      enabled: false,
    },
    series: [
      { type: 'line', data: dots }
    ],
    xAxis: {
      categories: WEEK_DAYS_RU,
    },
    tooltip: {
      pointFormat: "<b>{point.y}</b>",
    },
    yAxis: {
      title: { text: '' }
    }
  }

  return (
    <Chart highcharts={Highcharts} options={options} />
  )
}