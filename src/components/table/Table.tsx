import { Row } from './components/row'
import type { TableProps } from "./types";
import {useState} from "react";

import styles from './Table.module.scss'

export function Table({ data }: TableProps) {
  const [openedRow, setOpenedRow] = useState<string>();

  return (
    <table className={styles.table}>
      <colgroup>
        <col width="50%" />
        <col width="25%" />
        <col width="25%" />
      </colgroup>

      <thead>
        <tr>
          <th className={styles.cell}>Показатель</th>
          <th className={styles.cell}>Текущий день</th>
          <th className={styles.cell}>Вчера</th>
        </tr>
      </thead>
      <tbody>
        {data.map((rowData) => {
          return (
            <Row
              key={rowData.name}
              rowData={rowData}
              openedRow={openedRow}
              onOpenRow={(rowName: string) => {
                if (openedRow === rowName) { setOpenedRow(undefined); }
                else setOpenedRow(rowName);
              }}
            />
          )
        })}
      </tbody>
    </table>

  )
}