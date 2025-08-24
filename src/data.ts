import type { ResponseData } from "./types";

export const dataResponse: ResponseData[] = [
  {
    name: "Выручка, руб",
    groups: [
      { id: "cash", name: "Наличные" },
      { id: "cashless", name: "Безналичный расчет" },
      { id: "cards", name: "Кредитные карты" }
    ],
    values: [
      {
        cash: 50000,
        cashless: 30000,
        cards: 45000
      },
      {
        cash: 60000,
        cashless: 50000,
        cards: 75000
      },
      {
        cash: 80000,
        cashless: 85000,
        cards: 65000
      },
      {
        cash: 30000,
        cashless: 25000,
        cards: 43000
      },
      {
        cash: 34000,
        cashless: 35000,
        cards: 40000
      },
      {
        cash: 60000,
        cashless: 50000,
        cards: 75000
      },
      {
        cash: 90000,
        cashless: 100000,
        cards: 110000
      },
    ]
  },
  {
    name: "Средний чек, руб",
    // можно кастомизировать колонки
    groups: [
      { id: "rowName1", name: "Метрика 1" },
      { id: "rowName2", name: "Метрика 2" },
      { id: "rowName3", name: "Метрика 3" }
    ],
    values: [
      {
        rowName1: 1300,
        rowName2: 1200,
        rowName3: 1100
      },
      {
        rowName1: 900,
        rowName2: 800,
        rowName3: 700
      },
      {
        rowName1: 400,
        rowName2: 300,
        rowName3: 200
      },
      {
        rowName1: 1000,
        rowName2: 800,
        rowName3: 1400
      },
      {
        rowName1: 800,
        rowName2: 900,
        rowName3: 1200
      },
    ]
  }
];