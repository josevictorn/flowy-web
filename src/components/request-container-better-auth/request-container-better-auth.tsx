import { useEffect, useState } from 'react'
import { Spinner } from '@/components/ui/spinner'
import type { RequestContainerBetterAuthProps } from './types'

const isEmptyArray = (value: unknown): boolean =>
  Array.isArray(value) && value.length === 0

const isEmptyResults = (data: unknown): boolean =>
  typeof data === 'object' &&
  data !== null &&
  'results' in data &&
  isEmptyArray((data as { results: unknown }).results)

function DefaultLoading() {
  return (
    <div className="flex items-center justify-center p-8">
      <Spinner className="size-8" />
    </div>
  )
}

function DefaultError() {
  return (
    <div className="flex items-center justify-center p-8 text-destructive">
      <p>Erro ao carregar dados</p>
    </div>
  )
}

function DefaultEmpty({ emptyText }: { emptyText: string }) {
  return (
    <div className="flex items-center justify-center p-8 text-muted-foreground">
      <p>{emptyText}</p>
    </div>
  )
}

export function RequestContainerBetterAuth<
  DataTypes extends ReadonlyArray<unknown>,
>({
  requests,
  emptyText = 'Nenhum registro encontrado',
  CustomEmptyComponent,
  CustomLoadingComponent,
  CustomErrorComponent,
  children,
}: RequestContainerBetterAuthProps<DataTypes>) {
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)
  const [data, setData] = useState<DataTypes | null>(null)

  const LoadingComponent = CustomLoadingComponent || DefaultLoading
  const ErrorComponent = CustomErrorComponent || DefaultError
  const EmptyComponent = CustomEmptyComponent || DefaultEmpty

  useEffect(() => {
    async function executeRequests() {
      setIsLoading(true)
      setIsError(false)

      try {
        const results = await Promise.all(
          requests.map((requestFn) => requestFn()),
        )
        setData(results as unknown as DataTypes)
      } catch {
        setIsError(true)
      } finally {
        setIsLoading(false)
      }
    }

    executeRequests()
  }, [requests])

  if (isLoading) {
    return <LoadingComponent />
  }

  if (isError) {
    return <ErrorComponent />
  }

  const isEmptyData =
    !data ||
    data.every((item) => !item || isEmptyResults(item) || isEmptyArray(item))

  if (isEmptyData) {
    return <EmptyComponent emptyText={emptyText} />
  }

  return children(data)
}
