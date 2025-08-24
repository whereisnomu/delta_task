export type RowValue = Record<string, number>;

export type ResponseData = {
  name: string;
  groups: { id: string, name: string }[];
  values: RowValue[];
}