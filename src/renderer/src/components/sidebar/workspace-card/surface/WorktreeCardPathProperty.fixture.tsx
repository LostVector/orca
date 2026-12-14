import { defineFixture } from '../../../../component-fixtures/component-fixture'
import { useAppStore } from '@/store'
import type { Worktree } from '../../../../../../shared/worktree/types'
import type { WorktreeCardProperty } from '../../../../../../shared/ui-chrome/ui-chrome-types'
import type { WorktreeCardStyle } from '@/store/appearance/worktree-card-style'
import { FIXTURE_REPO, makeWorktree } from '../../worktree-card-slot-fixture-seeds'
import WorktreeCard from './WorktreeCard'

const now = Date.now()
// The title defaults to the branch, and the folder name differs from it.
const workspace: Worktree = {
  ...makeWorktree({ id: 'path-property', name: 'fix-login', agents: [] }, now),
  displayName: 'user/auth-refactor',
  branch: 'user/auth-refactor'
}

function fixture(style: WorktreeCardStyle, properties: WorktreeCardProperty[]) {
  return defineFixture({
    width: 300,
    setup: () =>
      useAppStore.setState((state) => ({
        repos: [FIXTURE_REPO],
        worktreesByRepo: { [FIXTURE_REPO.id]: [workspace] },
        settings: state.settings
          ? {
              ...state.settings,
              experimentalNewWorktreeCardStyle: style !== 'classic',
              experimentalWorktreeCardV2: style === 'v2'
            }
          : null,
        worktreeCardsIntroChoice: null,
        worktreeCardProperties: properties
      })),
    render: () => (
      <WorktreeCard
        worktree={workspace}
        repo={FIXTURE_REPO}
        isActive={false}
        hideRepoBadge
        nativeDragEnabled={false}
      />
    )
  })
}

const OFF: WorktreeCardProperty[] = ['status', 'branch']
const ON: WorktreeCardProperty[] = [...OFF, 'path']

export const classicOff = fixture('classic', OFF)
export const classicOn = fixture('classic', ON)
export const v1Off = fixture('v1', OFF)
export const v1On = fixture('v1', ON)
export const v2Off = fixture('v2', OFF)
export const v2On = fixture('v2', ON)
