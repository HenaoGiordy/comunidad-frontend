import "./CustomTable.css";
import type { TableColumn } from "./table.interface";

interface Props<T> {
    columns: TableColumn<T>[];
    data: T[];
    emptyMessage?: string;
    actions?: (row: T) => React.ReactNode;
}

export function CustomTable<T extends object>({
    columns,
    data,
    emptyMessage = "No hay datos para mostrar.",
    actions
}: Props<T>) {
    return (
        <div className="table-wrapper">
            <table className="custom-table">
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <th className="table-header" key={String(column.accessor)}>{column.header}</th>
                        ))}
                        {actions && <th className="table-header">Acciones</th>}
                    </tr>
                </thead>
                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td className="table-empty" colSpan={columns.length + (actions ? 1 : 0)}>
                                {emptyMessage}
                            </td>
                        </tr>
                    ) : (
                        data.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                {columns.map((column) => (
                                    <td className="table-record" key={String(column.accessor)}>
                                        {row[column.accessor] == null ? "—" : String(row[column.accessor])}
                                    </td>
                                ))}
                                {actions && (
                                    <td className="table-record">
                                        {actions(row)}
                                    </td>
                                )}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}