import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppButton } from '../../components/AppButton'
import { AppCard } from '../../components/AppCard'
import { AppScreen } from '../../components/AppScreen'
import { AppText } from '../../components/AppText'
import { AppTextInput } from '../../components/AppTextInput'
import { Avatar } from '../../components/Avatar'
import { IconButton } from '../../components/IconButton'
import { RoleBadge } from '../../components/RoleBadge'
import { ScreenHeader } from '../../components/ScreenHeader'
import { Section } from '../../components/Section'
import { SegmentedControl } from '../../components/SegmentedControl'
import { SkeletonList } from '../../components/Skeleton'
import { ErrorState } from '../../components/StateMessage'
import { useFeedback } from '../../context/FeedbackContext'
import { useCollection, useCollectionMutations } from '../../hooks/useCollections'
import { colors, spacing } from '../../theme'
import type {
  CollectionMember,
  Permission,
  Role,
  UserSummary,
} from '../../types/models'
import type { MainScreenProps } from '../../types/navigation'
import { isOwner } from '../../utils/permissions'
import { getDisplayName } from '../../utils/user'
import { isEmail } from '../../utils/validation'

export function MembersScreen({ route }: MainScreenProps<'Members'>) {
  const { t } = useTranslation()
  const { collectionId } = route.params
  const { data, error, refetch } = useCollection(collectionId)
  const canManage = isOwner(data?.currentUserPermission)

  return (
    <AppScreen
      scrollable
      contentStyle={styles.content}
      header={<ScreenHeader title={t('members.title')} />}
    >
      {data ? (
        <>
          {canManage && <InviteForm collectionId={collectionId} />}

          <Section
            title={t('members.count', { count: data.members.length + 1 })}
          >
            <AppCard padding={false}>
              <PersonRow user={data.owner} role="OWNER" />
              {data.members.map((member) =>
                canManage ? (
                  <ManagedMember
                    key={member.id}
                    collectionId={collectionId}
                    member={member}
                  />
                ) : (
                  <PersonRow
                    key={member.id}
                    user={member.user}
                    role={member.permission}
                    separated
                  />
                ),
              )}
            </AppCard>
          </Section>
        </>
      ) : error ? (
        <ErrorState error={error} onRetry={() => void refetch()} />
      ) : (
        <SkeletonList count={3} height={72} />
      )}
    </AppScreen>
  )
}

function usePermissionOptions() {
  const { t } = useTranslation()

  return [
    { value: 'READ' as const, label: t('roles.READ') },
    { value: 'WRITE' as const, label: t('roles.WRITE') },
  ]
}

function InviteForm({ collectionId }: { collectionId: string }) {
  const { t } = useTranslation()
  const { showSuccess, showError } = useFeedback()
  const { addMember } = useCollectionMutations(collectionId)
  const permissionOptions = usePermissionOptions()

  const [email, setEmail] = useState('')
  const [permission, setPermission] = useState<Permission>('WRITE')
  const [showErrors, setShowErrors] = useState(false)

  const emailError = !isEmail(email.trim()) ? t('auth.errors.email') : undefined

  const submit = () => {
    setShowErrors(true)
    if (emailError) return

    addMember.mutate(
      { email: email.trim(), permission },
      {
        onSuccess: () => {
          setEmail('')
          setShowErrors(false)
          showSuccess(t('members.invited'))
        },
        onError: showError,
      },
    )
  }

  return (
    <Section title={t('members.invite')} description={t('members.inviteHint')}>
      <AppTextInput
        label={t('auth.email')}
        icon="mail-outline"
        placeholder={t('auth.emailPlaceholder')}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        error={showErrors ? emailError : undefined}
      />
      <SegmentedControl
        value={permission}
        onChange={setPermission}
        options={permissionOptions}
      />
      <AppText variant="bodySmall" color={colors.textMuted}>
        {t(`members.permissionHints.${permission}`)}
      </AppText>
      <AppButton
        title={t('members.sendInvite')}
        icon="person-add-alt"
        loading={addMember.isPending}
        onPress={submit}
      />
    </Section>
  )
}

function ManagedMember({
  collectionId,
  member,
}: {
  collectionId: string
  member: CollectionMember
}) {
  const { t } = useTranslation()
  const { confirm, showSuccess, showError } = useFeedback()
  const { updateMember, removeMember } = useCollectionMutations(collectionId)
  const permissionOptions = usePermissionOptions()

  const name = getDisplayName(member.user)
  const permission = updateMember.isPending
    ? updateMember.variables.permission
    : member.permission

  const changePermission = (next: Permission) => {
    if (next === permission) return

    updateMember.mutate(
      { userId: member.userId, permission: next },
      { onError: showError },
    )
  }

  const handleRemove = async () => {
    const accepted = await confirm({
      title: t('members.removeTitle', { name }),
      message: t('members.removeMessage'),
      confirmLabel: t('members.remove'),
    })
    if (!accepted) return

    // mutateAsync: esta fila se desmonta al refrescar la lista, y los callbacks
    // de mutate no se ejecutarían.
    try {
      await removeMember.mutateAsync(member.userId)
      showSuccess(t('members.removed'))
    } catch (error) {
      showError(error)
    }
  }

  return (
    <View style={[styles.managed, styles.separator]}>
      <View style={styles.person}>
        <Person user={member.user} />
        <IconButton
          icon="person-remove"
          label={t('members.removeTitle', { name })}
          color={colors.roseStrong}
          disabled={removeMember.isPending}
          onPress={() => void handleRemove()}
        />
      </View>
      <SegmentedControl
        value={permission}
        onChange={changePermission}
        options={permissionOptions}
        disabled={updateMember.isPending}
      />
    </View>
  )
}

function PersonRow({
  user,
  role,
  separated = false,
}: {
  user: UserSummary
  role: Role
  separated?: boolean
}) {
  return (
    <View
      style={[styles.managed, styles.person, separated && styles.separator]}
    >
      <Person user={user} />
      <RoleBadge role={role} />
    </View>
  )
}

function Person({ user }: { user: UserSummary }) {
  const name = getDisplayName(user)

  return (
    <>
      <Avatar name={name} />
      <View style={styles.texts}>
        <AppText variant="subtitle" numberOfLines={1}>
          {name}
        </AppText>
        <AppText variant="label" color={colors.textMuted} numberOfLines={1}>
          {user.email}
        </AppText>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.xl,
    paddingTop: spacing.sm,
  },
  managed: {
    gap: 12,
    padding: spacing.md,
  },
  separator: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  person: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  texts: {
    flex: 1,
  },
})
