import { Table } from '@chakra-ui/react';
import type { ReactNode } from 'react';

type Column = {
  align?: 'center' | 'left' | 'right';
  header: string;
  key: string;
  width?: string;
};

// Props come straight from MDX, so either array may be missing.
type EnhancedTableProps = {
  columns?: Array<Column>;
  compact?: boolean;
  data?: Array<Record<string, ReactNode>>;
  hoverable?: boolean;
  striped?: boolean;
};

const ALIGN = { center: 'center', left: 'start', right: 'end' } as const;

/** Data-driven table for MDX: `<EnhancedTable columns={[...]} data={[...]} />`. */
export const EnhancedTable = ({
  columns,
  compact = false,
  data,
  hoverable = true,
  striped = false,
}: EnhancedTableProps) => {
  if (!(Array.isArray(columns) && Array.isArray(data))) {
    return null;
  }

  return (
    <Table.ScrollArea
      borderRadius="lg"
      borderWidth="1px"
      className="not-prose"
      marginY="6"
    >
      <Table.Root
        interactive={hoverable}
        size={compact ? 'sm' : 'md'}
        striped={striped}
      >
        <Table.Header>
          <Table.Row bg="bg.muted">
            {columns.map((column) => (
              <Table.ColumnHeader
                key={column.key}
                textAlign={ALIGN[column.align ?? 'left']}
                width={column.width}
              >
                {column.header}
              </Table.ColumnHeader>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {data.map((row, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: MDX rows have no id and never reorder
            <Table.Row key={index}>
              {columns.map((column) => (
                <Table.Cell
                  key={column.key}
                  textAlign={ALIGN[column.align ?? 'left']}
                  verticalAlign="top"
                >
                  {row[column.key]}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Table.ScrollArea>
  );
};
