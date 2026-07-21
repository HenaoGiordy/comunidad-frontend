import "./CustomTable.css";
import type { TableColumn } from "./table.interface";

interface Props<T> {
    columns: TableColumn<T>[];
    data: T[];
    emptyMessage?: string;
}

export function CustomTable<T extends object>({ columns, data, emptyMessage = "No hay datos para mostrar." }: Props<T>) {
    return (
        <div className="table-wrapper">
            <table className="custom-table">
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <th key={String(column.accessor)}>{column.header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td className="table-empty" colSpan={columns.length}>
                                {emptyMessage}
                            </td>
                        </tr>
                    ) : (
                        data.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                {columns.map((column) => (
                                    <td key={String(column.accessor)}>
                                        {row[column.accessor] == null ? "—" : String(row[column.accessor])}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
