export interface RequestContainerBetterAuthProps<
  DataTypes extends ReadonlyArray<unknown>,
> {
  requests: {
    [Index in keyof DataTypes]: () => Promise<DataTypes[Index]>
  }
  children: (data: DataTypes) => React.ReactNode
  emptyText?: string
  CustomEmptyComponent?: React.FC
  CustomLoadingComponent?: React.FC
  CustomErrorComponent?: React.FC
}
