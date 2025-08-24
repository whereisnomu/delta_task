import { Table } from "./components/table";

import { dataResponse } from './data';
import './App.css'

export default function App() {
  return (
    <Table data={dataResponse} />
  );
}

