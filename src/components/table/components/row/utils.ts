import type { RowValue } from "../../../../types.ts";

export function getTotal(rowValue: RowValue) {
  return Object.values(rowValue).reduce((acc, curr) => acc + curr, 0)
}

export function getPercent(currentValue: number, oldValue: number) {
  return (oldValue - currentValue) / currentValue * 100;
}

export function formatValue(value: number) {
  return value.toLocaleString('ru-RU')
}