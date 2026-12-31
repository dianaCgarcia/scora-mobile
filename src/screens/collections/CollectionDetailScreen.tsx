import { useMemo, useState } from 'react'
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppButton } from '../../components/AppButton'
import { AppCard } from '../../components/AppCard'
import { AppScreen } from '../../components/AppScreen'
import { AppText } from '../../components/AppText'
import { AppTextInput } from '../../components/AppTextInput'
import { Chip } from '../../components/Chip'
import { RatingTypeBadge } from '../../components/collections/RatingTypeBadge'
import { Fab, FAB_CLEARANCE } from '../../components/Fab'
import { IconButton } from '../../components/IconButton'
import { ActiveFilters } from '../../components/items/ActiveFilters'
import { ItemCard, type ItemLayout } from '../../components/items/ItemCard'
import { RoleBadge } from '../../components/RoleBadge'
import { ScreenHeader } from '../../components/ScreenHeader'
import { SkeletonList } from '../../components/Skeleton'
import { EmptyState, ErrorState } from '../../components/StateMessage'
import { useCollection } from '../../hooks/useCollections'
import { useItems } from '../../hooks/useItems'
import { useManualRefresh } from '../../hooks/useManualRefresh'
import { colors, spacing } from '../../theme'
import type { CollectionDetail, Item } from '../../types/models'
import type { MainScreenProps } from '../../types/navigation'
import {
  keepKnownFilters,
  matchesFilters,
  type ItemFilters,
} from '../../utils/itemFilters'
import { canWrite, isOwner } from '../../utils/permissions'
import { formatNumber } from '../../utils/rating'
import { matchesSearch } from '../../utils/search'

// Los ítems sin evaluar van al final.
const UNRATED = -Number.MAX_VALUE

const sorters = {
  recent: (a: Item, b: Item) => b.createdAt.localeCompare(a.createdAt),
  score: (a: Item, b: Item) =>
    (b.averageScore ?? UNRATED) - (a.averageScore ?? UNRATED),
  name: (a: Item, b: Item) => a.name.localeCompare(b.name),
}

type Sort = keyof typeof sorters

const sortOptions: Sort[] = ['recent', 'score', 'name']

export function CollectionDetailScreen({
  navigation,
  route,
}: MainScreenProps<'CollectionDetail'>) {
  const { t } = useTranslation()
  const { collectionId } = route.params
  const collection = useCollection(collectionId)
  const items = useItems(collectionId)
  const { isRefreshing, refresh } = useManualRefresh(
    collection.refetch,
    items.refetch,
  )

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<Sort>('recent')
  const [layout, setLayout] = useState<ItemLayout>('list')

  const filters = useMemo(
    () =>
      keepKnownFilters(
        route.params.filters ?? {},
        collection.data?.detailFields ?? [],
      ),
    [route.params.filters, collection.data?.detailFields],
  )
  const filterCount = Object.keys(filters).length
  const setFilters = (next: ItemFilters) =>
    navigation.setParams({ filters: next })

  const visible = useMemo(
    () =>
      (items.data ?? [])
        .filter((item) => matchesFilters(item, filters))
        .filter((item) =>
          matchesSearch(search, [
            item.name,
            ...item.detailValues.flatMap((value) => [
              value.valueString,
              ...value.valueStringArray,
              value.valueNumber !== null ? String(value.valueNumber) : null,
            ]),
          ]),
        )
        .sort(sorters[sort]),
    [items.data, filters, search, sort],
  )

  const role = collection.data?.currentUserPermission
  const hasItems = items.data !== undefined && items.data.length > 0
  const error = collection.error ?? items.error
  const addItem = () => navigation.navigate('ItemForm', { collectionId })

  if (!collection.data || !items.data) {
    return (
      <AppScreen
        scrollable
        contentStyle={styles.loading}
        header={<ScreenHeader />}
      >
        {error ? (
          <ErrorState error={error} onRetry={refresh} />
        ) : (
          <SkeletonList />
        )}
      </AppScreen>
    )
  }

  const config = collection.data

  return (
    <AppScreen
      header={
        <ScreenHeader
          actions={
            <>
              <IconButton
                icon={isOwner(role) ? 'person-add-alt' : 'group'}
                label={t('members.title')}
                onPress={() => navigation.navigate('Members', { collectionId })}
              />
              {isOwner(role) && (
                <IconButton
                  icon="settings"
                  label={t('collectionForm.editTitle')}
                  onPress={() =>
                    navigation.navigate('CollectionForm', { collectionId })
                  }
                />
              )}
            </>
          }
        />
      }
    >
      <FlatList
        // FlatList no admite cambiar numColumns sin volver a montarse.
        key={layout}
        numColumns={layout === 'grid' ? 2 : 1}
        columnWrapperStyle={layout === 'grid' ? styles.columns : undefined}
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            config={config}
            layout={layout}
            onPress={() =>
              navigation.navigate('ItemDetail', {
                collectionId,
                itemId: item.id,
              })
            }
          />
        )}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <CollectionSummaryHeader collection={config} items={items.data} />

            {hasItems && (
              <>
                {canWrite(role) && (
                  <AppButton
                    title={t('prediction.title')}
                    icon="photo-camera"
                    variant="secondary"
                    size="small"
                    onPress={() =>
                      navigation.navigate('Prediction', { collectionId })
                    }
                  />
                )}
                <View style={styles.searchRow}>
                  <View style={styles.search}>
                    <AppTextInput
                      icon="search"
                      placeholder={t('items.search')}
                      value={search}
                      onChangeText={setSearch}
                      autoCorrect={false}
                      returnKeyType="search"
                    />
                  </View>
                  {config.detailFields.length > 0 && (
                    <IconButton
                      icon="filter-list"
                      label={t('filters.title')}
                      outlined
                      color={filterCount > 0 ? colors.primary : undefined}
                      onPress={() =>
                        navigation.navigate('ItemFilters', {
                          collectionId,
                          filters,
                        })
                      }
                    />
                  )}
                  <IconButton
                    icon={layout === 'list' ? 'grid-view' : 'view-list'}
                    label={t(
                      layout === 'list' ? 'items.showGrid' : 'items.showList',
                    )}
                    outlined
                    onPress={() =>
                      setLayout(layout === 'list' ? 'grid' : 'list')
                    }
                  />
                </View>
                {filterCount > 0 && (
                  <ActiveFilters
                    fields={config.detailFields}
                    filters={filters}
                    onChange={setFilters}
                  />
                )}
                <View style={styles.sort}>
                  {sortOptions.map((option) => (
                    <Chip
                      key={option}
                      label={t(`items.sort.${option}`)}
                      selected={sort === option}
                      onPress={() => setSort(option)}
                    />
                  ))}
                </View>
                {(filterCount > 0 || search.trim() !== '') && (
                  <AppText variant="bodySmall" color={colors.textMuted}>
                    {t('items.resultCount', { count: visible.length })}
                  </AppText>
                )}
              </>
            )}
          </View>
        }
        ListEmptyComponent={
          hasItems ? (
            <EmptyState
              icon="search-off"
              title={t('common.noResults')}
              message={t('common.noResultsMessage')}
            />
          ) : (
            <EmptyState
              icon="library-add"
              title={t('items.emptyTitle')}
              message={t(
                canWrite(role) ? 'items.emptyMessage' : 'items.emptyReadOnly',
              )}
              action={
                canWrite(role)
                  ? { label: t('items.addFirst'), onPress: addItem }
                  : undefined
              }
            />
          )
        }
      />

      {canWrite(role) && hasItems && (
        <Fab label={t('items.add')} onPress={addItem} />
      )}
    </AppScreen>
  )
}

function CollectionSummaryHeader({
  collection,
  items,
}: {
  collection: CollectionDetail
  items: Item[]
}) {
  const { t } = useTranslation()

  const scores = items.flatMap(({ averageScore }) =>
    averageScore === null ? [] : [averageScore],
  )
  const average =
    scores.length > 0
      ? scores.reduce((sum, score) => sum + score, 0) / scores.length
      : null
  const averageLabel =
    average === null
      ? '–'
      : collection.ratingType === 'SIMPLE'
        ? `${Math.round(average)}%`
        : average.toFixed(1)

  const stats = [
    { label: t('items.stats.items'), value: formatNumber(items.length) },
    {
      label: t(
        collection.ratingType === 'SIMPLE'
          ? 'items.stats.likes'
          : 'items.stats.average',
      ),
      value: averageLabel,
    },
    {
      label: t('items.stats.members'),
      value: formatNumber(collection.members.length + 1),
    },
  ]

  return (
    <View style={styles.summary}>
      <View style={styles.badges}>
        <RoleBadge role={collection.currentUserPermission} />
        <RatingTypeBadge config={collection} />
      </View>
      <AppText variant="title" accessibilityRole="header">
        {collection.name}
      </AppText>
      {collection.description ? (
        <AppText variant="bodySmall" color={colors.textMuted}>
          {collection.description}
        </AppText>
      ) : null}

      <AppCard style={styles.stats}>
        {stats.map((stat) => (
          <View key={stat.label} style={styles.stat}>
            <AppText variant="heading">{stat.value}</AppText>
            <AppText variant="label" color={colors.textMuted} align="center">
              {stat.label}
            </AppText>
          </View>
        ))}
      </AppCard>
    </View>
  )
}

const styles = StyleSheet.create({
  loading: {
    paddingTop: spacing.sm,
  },
  list: {
    gap: 12,
    paddingHorizontal: spacing.md,
    paddingBottom: FAB_CLEARANCE,
  },
  columns: {
    justifyContent: 'space-between',
  },
  header: {
    gap: 12,
    marginBottom: spacing.xs,
  },
  summary: {
    gap: spacing.sm,
  },
  badges: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  stats: {
    flexDirection: 'row',
    marginTop: spacing.xs,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  search: {
    flex: 1,
  },
  sort: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
})
