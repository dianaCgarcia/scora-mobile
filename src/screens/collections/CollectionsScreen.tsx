import { useMemo, useState } from 'react'
import { FlatList, Pressable, RefreshControl, StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppScreen } from '../../components/AppScreen'
import { AppText } from '../../components/AppText'
import { AppTextInput } from '../../components/AppTextInput'
import { Avatar } from '../../components/Avatar'
import { CollectionCard } from '../../components/collections/CollectionCard'
import { Fab, FAB_CLEARANCE } from '../../components/Fab'
import { SegmentedControl } from '../../components/SegmentedControl'
import { SkeletonList } from '../../components/Skeleton'
import { EmptyState, ErrorState } from '../../components/StateMessage'
import { useAuth } from '../../context/AuthContext'
import { useCollections } from '../../hooks/useCollections'
import { useManualRefresh } from '../../hooks/useManualRefresh'
import { colors, spacing } from '../../theme'
import type { MainScreenProps } from '../../types/navigation'
import { matchesSearch } from '../../utils/search'
import { getDisplayName } from '../../utils/user'

type Filter = 'all' | 'personal' | 'shared'

export function CollectionsScreen({
  navigation,
}: MainScreenProps<'Collections'>) {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data, error, isPending, refetch } = useCollections()
  const { isRefreshing, refresh } = useManualRefresh(refetch)
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')

  const visible = useMemo(
    () =>
      (data ?? [])
        .filter(
          ({ role }) =>
            filter === 'all' || (role === 'OWNER') === (filter === 'personal'),
        )
        .filter(({ name, description }) =>
          matchesSearch(search, [name, description]),
        )
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [data, filter, search],
  )

  const createCollection = () => navigation.navigate('CollectionForm', {})
  const name = user ? getDisplayName(user) : ''

  const renderEmpty = () => {
    if (isPending) return <SkeletonList />
    if (error) return <ErrorState error={error} onRetry={() => void refetch()} />

    if (data?.length === 0) {
      return (
        <EmptyState
          icon="collections-bookmark"
          title={t('collections.emptyTitle')}
          message={t('collections.emptyMessage')}
          action={{ label: t('collections.createFirst'), onPress: createCollection }}
        />
      )
    }

    if (filter === 'shared' && !search.trim()) {
      return (
        <EmptyState
          icon="group"
          title={t('collections.noSharedTitle')}
          message={t('collections.noSharedMessage')}
        />
      )
    }

    return (
      <EmptyState
        icon="search-off"
        title={t('common.noResults')}
        message={t('common.noResultsMessage')}
      />
    )
  }

  return (
    <AppScreen
      header={
        <View style={styles.header}>
          <View style={styles.greeting}>
            <AppText variant="title" numberOfLines={1} accessibilityRole="header">
              {t('collections.greeting', { name })}
            </AppText>
            <AppText variant="bodySmall" color={colors.textMuted}>
              {data
                ? t('collections.count', { count: data.length })
                : t('collections.subtitle')}
            </AppText>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('account.title')}
            hitSlop={8}
            onPress={() => navigation.navigate('Account')}
          >
            <Avatar name={name} size={44} />
          </Pressable>
        </View>
      }
    >
      <FlatList
        data={visible}
        keyExtractor={(collection) => collection.id}
        renderItem={({ item }) => (
          <CollectionCard
            collection={item}
            onPress={() =>
              navigation.navigate('CollectionDetail', { collectionId: item.id })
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
          data && data.length > 0 ? (
            <View style={styles.filters}>
              <AppTextInput
                icon="search"
                placeholder={t('collections.search')}
                value={search}
                onChangeText={setSearch}
                autoCorrect={false}
                returnKeyType="search"
              />
              <SegmentedControl
                value={filter}
                onChange={setFilter}
                options={[
                  { value: 'all', label: t('collections.all') },
                  { value: 'personal', label: t('collections.personal') },
                  { value: 'shared', label: t('collections.shared') },
                ]}
              />
            </View>
          ) : undefined
        }
        ListEmptyComponent={renderEmpty()}
      />

      {data && data.length > 0 && (
        <Fab label={t('collections.new')} onPress={createCollection} />
      )}
    </AppScreen>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  greeting: {
    flex: 1,
  },
  list: {
    gap: 12,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: FAB_CLEARANCE,
  },
  filters: {
    gap: 12,
    marginBottom: spacing.xs,
  },
})
