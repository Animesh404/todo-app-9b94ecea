import {
  Container,
  EmptyState,
  Flex,
  Heading,
  Table,
  VStack,
} from "@chakra-ui/react"
import { useQuery } from "@tanstack/react-query"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { FiSearch } from "react-icons/fi"
import { z } from "zod"

import { ItemsService } from "@/client"
import { ItemActionsMenu } from "@/components/Common/ItemActionsMenu"
import AddItem from "@/components/Items/AddItem"
import PendingItems from "@/components/Pending/PendingItems"
import {
  PaginationItems,
  PaginationNextTrigger,
  PaginationPrevTrigger,
  PaginationRoot,
} from "@/components/ui/pagination.tsx"

const itemsSearchSchema = z.object({
  page: z.number().catch(1),
})

const PER_PAGE = 5

function getItemsQueryOptions({ page }: { page: number }) {
  return {
    queryFn: () =>
      ItemsService.readItems({ skip: (page - 1) * PER_PAGE, limit: PER_PAGE }),
    queryKey: ["items", { page }],
  }
}

export const Route = createFileRoute("/_layout/items")({
  component: Items,
  validateSearch: (search) => itemsSearchSchema.parse(search),
})

function ItemsTable() {
  const navigate = useNavigate({ from: Route.fullPath })
  const { page } = Route.useSearch()

  const { data, isLoading, isPlaceholderData } = useQuery({
    ...getItemsQueryOptions({ page }),
    placeholderData: (prevData) => prevData,
  })

  const setPage = (page: number) =>
    navigate({
      search: (prev: { [key: string]: string }) => ({ ...prev, page }),
    })

  const items = data?.data.slice(0, PER_PAGE) ?? []
  const count = data?.count ?? 0

  if (isLoading) {
    return <PendingItems />
  }

  if (items.length === 0) {
    return (
      <div className="neobrutalist-card">
        <EmptyState.Root>
          <EmptyState.Content>
            <EmptyState.Indicator>
              <div style={{ fontSize: '4rem' }}>📋</div>
            </EmptyState.Indicator>
            <VStack textAlign="center">
              <EmptyState.Title color="neobrutalist.dark" fontWeight="900">
                No todos yet! 
              </EmptyState.Title>
              <EmptyState.Description color="neobrutalist.dark" fontWeight="bold">
                Add your first todo to get organized! 🚀
              </EmptyState.Description>
            </VStack>
          </EmptyState.Content>
        </EmptyState.Root>
      </div>
    )
  }

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high': return '#FF6B6B'
      case 'medium': return '#74B9FF'  
      case 'low': return '#00B894'
      default: return '#74B9FF'
    }
  }

  const getPriorityEmoji = (priority?: string) => {
    switch (priority) {
      case 'high': return '🔥'
      case 'medium': return '⚡'  
      case 'low': return '🐌'
      default: return '⚡'
    }
  }

  return (
    <>
      <div className="neobrutalist-card">
        <Table.Root size={{ base: "sm", md: "md" }}>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>Status</Table.ColumnHeader>
              <Table.ColumnHeader>Todo</Table.ColumnHeader>
              <Table.ColumnHeader>Priority</Table.ColumnHeader>
              <Table.ColumnHeader>Due Date</Table.ColumnHeader>
              <Table.ColumnHeader>Actions</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {items?.map((item) => (
              <Table.Row 
                key={item.id} 
                opacity={isPlaceholderData ? 0.5 : 1}
                bg={item.is_completed ? '#F0F8FF' : '#FFFFFF'}
                textDecoration={item.is_completed ? 'line-through' : 'none'}
              >
                <Table.Cell>
                  <div style={{ 
                    fontSize: '1.5rem',
                    color: item.is_completed ? '#00B894' : '#DDD'
                  }}>
                    {item.is_completed ? '✅' : '⭕'}
                  </div>
                </Table.Cell>
                <Table.Cell>
                  <VStack align="start" gap={1}>
                    <Text fontWeight="bold" color="neobrutalist.dark">
                      {item.title}
                    </Text>
                    {item.description && (
                      <Text fontSize="sm" color="gray.600">
                        {item.description}
                      </Text>
                    )}
                  </VStack>
                </Table.Cell>
                <Table.Cell>
                  <Flex align="center" gap={2}>
                    <span style={{ fontSize: '1.2rem' }}>
                      {getPriorityEmoji(item.priority)}
                    </span>
                    <Text 
                      fontWeight="bold" 
                      color={getPriorityColor(item.priority)}
                      textTransform="uppercase"
                      fontSize="xs"
                    >
                      {item.priority || 'medium'}
                    </Text>
                  </Flex>
                </Table.Cell>
                <Table.Cell>
                  {item.due_date ? (
                    <Text fontSize="sm" fontWeight="bold">
                      {new Date(item.due_date).toLocaleDateString()}
                    </Text>
                  ) : (
                    <Text fontSize="sm" color="gray">No due date</Text>
                  )}
                </Table.Cell>
                <Table.Cell>
                  <ItemActionsMenu item={item} />
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </div>
      <Flex justifyContent="flex-end" mt={4}>
        <PaginationRoot
          count={count}
          pageSize={PER_PAGE}
          onPageChange={({ page }) => setPage(page)}
        >
          <Flex>
            <PaginationPrevTrigger />
            <PaginationItems />
            <PaginationNextTrigger />
          </Flex>
        </PaginationRoot>
      </Flex>
    </>
  )
}

function Items() {
  return (
    <Container maxW="full" className="neobrutalist-container">
      <div className="neobrutalist-card">
        <Heading 
          size="2xl" 
          pt={4} 
          pb={4} 
          textAlign="center"
          color="neobrutalist.dark"
          fontWeight="900"
          textTransform="uppercase"
          letterSpacing="2px"
        >
          📝 My Todo App
        </Heading>
      </div>
      <AddItem />
      <ItemsTable />
    </Container>
  )
}
