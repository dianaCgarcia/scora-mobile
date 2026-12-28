import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { Modal, Pressable, StyleSheet, View } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useTranslation } from 'react-i18next'

import { getErrorKey } from '../api/errors'
import { AppButton } from '../components/AppButton'
import { AppText } from '../components/AppText'
import { colors, radius, shadows, spacing } from '../theme'

const TOAST_DURATION_MS = 4000
// Debajo del encabezado, para no tapar el botón de volver.
const TOAST_OFFSET = 60

type Toast = {
  message: string
  tone: 'success' | 'error'
}

type ConfirmOptions = {
  title: string
  message: string
  confirmLabel: string
}

type FeedbackContextType = {
  showSuccess: (message: string) => void
  showWarning: (message: string) => void
  /** Traduce un error de la API y lo muestra. */
  showError: (error: unknown) => void
  /** Pide confirmar una acción destructiva. Resuelve true si la persona acepta. */
  confirm: (options: ConfirmOptions) => Promise<boolean>
}

const FeedbackContext = createContext<FeedbackContextType | null>(null)

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation()
  const insets = useSafeAreaInsets()
  const [toast, setToast] = useState<Toast | null>(null)
  const [dialog, setDialog] = useState<
    (ConfirmOptions & { resolve: (accepted: boolean) => void }) | null
  >(null)

  useEffect(() => {
    if (!toast) return

    const timer = setTimeout(() => setToast(null), TOAST_DURATION_MS)
    return () => clearTimeout(timer)
  }, [toast])

  const showSuccess = useCallback((message: string) => {
    setToast({ message, tone: 'success' })
  }, [])

  const showWarning = useCallback((message: string) => {
    setToast({ message, tone: 'error' })
  }, [])

  const showError = useCallback(
    (error: unknown) => {
      setToast({ message: t(getErrorKey(error)), tone: 'error' })
    },
    [t],
  )

  const confirm = useCallback(
    (options: ConfirmOptions) =>
      new Promise<boolean>((resolve) => {
        setDialog({ ...options, resolve })
      }),
    [],
  )

  const closeDialog = (accepted: boolean) => {
    dialog?.resolve(accepted)
    setDialog(null)
  }

  const value = useMemo(
    () => ({ showSuccess, showWarning, showError, confirm }),
    [showSuccess, showWarning, showError, confirm],
  )

  return (
    <FeedbackContext.Provider value={value}>
      {children}

      {toast && (
        <Pressable
          accessibilityRole="alert"
          accessibilityLiveRegion="assertive"
          onPress={() => setToast(null)}
          style={[styles.toast, { top: insets.top + TOAST_OFFSET }]}
        >
          <MaterialIcons
            name={toast.tone === 'success' ? 'check-circle' : 'error'}
            size={20}
            color={toast.tone === 'success' ? colors.emerald : colors.rose}
          />
          <AppText
            variant="bodySmall"
            color={colors.white}
            style={styles.toastText}
          >
            {toast.message}
          </AppText>
        </Pressable>
      )}

      {dialog && (
        <Modal
          transparent
          animationType="fade"
          statusBarTranslucent
          navigationBarTranslucent
          onRequestClose={() => closeDialog(false)}
        >
          <View style={styles.overlay}>
            <View style={styles.dialog} accessibilityViewIsModal>
              <AppText variant="heading">{dialog.title}</AppText>
              <AppText variant="bodySmall" color={colors.textMuted}>
                {dialog.message}
              </AppText>
              <View style={styles.dialogActions}>
                <View style={styles.dialogAction}>
                  <AppButton
                    title={t('common.cancel')}
                    variant="secondary"
                    size="small"
                    onPress={() => closeDialog(false)}
                  />
                </View>
                <View style={styles.dialogAction}>
                  <AppButton
                    title={dialog.confirmLabel}
                    variant="danger"
                    size="small"
                    onPress={() => closeDialog(true)}
                  />
                </View>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </FeedbackContext.Provider>
  )
}

export function useFeedback() {
  const context = useContext(FeedbackContext)

  if (!context) {
    throw new Error('useFeedback must be used inside FeedbackProvider')
  }

  return context
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.text,
    ...shadows.floating,
  },
  toastText: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    backgroundColor: colors.overlay,
  },
  dialog: {
    width: '100%',
    maxWidth: 400,
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
  },
  dialogActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  dialogAction: {
    flex: 1,
  },
})
