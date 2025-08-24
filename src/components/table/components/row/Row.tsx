import type { RowProps } from "./types.ts";
import {LineChart} from "../../../lineChart";
import cn from "classnames";

import {getTotal, getPercent, formatValue} from "./utils.ts";
import styles from "./Row.module.scss";


export function Row({
  rowData,
  openedRow,
  onOpenRow
}: RowProps) {
  const handleClick = (rowName: string) => {
    onOpenRow?.(rowName)
  }

  const dayLast = rowData.values[rowData.values.length - 1];
  const dayPreLast = rowData.values[rowData.values.length - 2];

  const dayLastTotal = getTotal(dayLast);
  const dayPreLastTotal = getTotal(dayPreLast);

  const percent = getPercent(dayLastTotal, dayPreLastTotal);
  const isPositive =  percent >= 0;

  return (
    <>
      <tr onClick={() => handleClick(rowData.name)}>
        <td className={styles.cell}>
          {rowData.name}
        </td>

        {/* Колонка Текущий день */}
        <td align="center" className={cn(styles.cell, styles.cell__dayLast)}>
          {formatValue(dayLastTotal)}
        </td>

        {/* Колонка Вчера */}
        <td className={cn(styles.cell, styles.cell__dayPreLast, {
          [styles.cell__positive]: isPositive,
          [styles.cell__negative]: !isPositive,
        })}>
          <div className={styles.cell_content}>
            <span>{formatValue(dayPreLastTotal)}</span>{' '}
            <b className={cn(styles.value_percent, {
              [styles.value__positive]: isPositive,
              [styles.value__negative]: !isPositive,
            })}>
              {percent.toFixed(0)} %
            </b>
          </div>
        </td>
      </tr>

      {openedRow === rowData.name && (
        <>
          <tr className={styles.row}>
            <td className={cn(styles.cell, styles.cell__lineChart)} colSpan={3}>
              <LineChart data={rowData} />
            </td>
          </tr>

          {rowData.groups.map(group => {
            const percent = getPercent(dayLast[group.id], dayPreLast[group.id]);
            const isPositive =  percent >= 0;

            return (
              <tr key={group.id} className={styles.row}>
                <td className={cn(styles.cell, styles.cell__offset)}>{group.name}</td>

                {/* Колонка Текущий день */}
                <td align="center" className={cn(styles.cell, styles.cell__dayLast)}>
                  {formatValue(dayLast[group.id])}
                </td>

                {/* Колонка Вчера */}
                <td className={cn(styles.cell, styles.cell__dayPreLast, {
                  [styles.cell__positive]: isPositive,
                  [styles.cell__negative]: !isPositive,
                })}>
                  <div className={styles.cell_content}>
                    <span>{formatValue(dayPreLast[group.id])}</span>{' '}
                    <b className={cn(styles.value_percent, {
                      [styles.value__positive]: isPositive,
                      [styles.value__negative]: !isPositive,
                    })}>
                      {percent.toFixed(0)} %
                    </b>
                  </div>
                </td>
              </tr>
            )
          })}
        </>
      )}
    </>
  )
}