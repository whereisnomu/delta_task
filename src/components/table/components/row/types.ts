import type {ResponseData} from "../../../../types";

export type RowProps = {
  rowData: ResponseData;
  openedRow?: string;
  onOpenRow?(rowName: string): void;
}