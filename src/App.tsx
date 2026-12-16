/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { DiscographyFanchant } from './pages/DiscographyFanchant';
import { DualGroupHome } from './pages/DualGroupHome';
import { GroupHistoryAwards } from './pages/GroupHistoryAwards';
import { LightstickSimulator } from './pages/LightstickSimulator';
import { MemberDetailProfile } from './pages/MemberDetailProfile';
import { MemberProfilesMascots } from './pages/MemberProfilesMascots';
import type {
  DiscographySubTab,
  GroupId,
  HomeFocus,
  PageId,
  RouteState,
} from './types';

function readStoredGroup(): GroupId {
  try {
    const saved = localStorage.getItem('onceStayGroup');
    if (saved === 'skz' || saved === 'twice') return saved;
  } catch {
    // ignore storage errors
  }
  return 'twice';
}

function saveGroup(group: GroupId) {
  try {
    localStorage.setItem('onceStayGroup', group);
  } catch {
    // ignore storage errors
  }
}

function parseInitialState(): RouteState {
  const params = new URLSearchParams(window.location.search);
  const pageParam = params.get('page') as PageId | null;
  const groupParam = params.get('group');
  const tabParam = params.get('tab');
  const memberParam = parseInt(params.get('id') || '0', 10);
  const lsMemberParam = parseInt(params.get('member') || '', 10);
  const colorParam = params.get('color') || undefined;

  const validPages: PageId[] = [
    'home',
    'group-history',
    'members',
    'member-detail',
    'discography',
    'lightstick',
  ];
  const page: PageId =
    pageParam && validPages.includes(pageParam) ? pageParam : 'home';

  const group: GroupId =
    groupParam === 'skz' || groupParam === 'twice'
      ? groupParam
      : readStoredGroup();

  const homeFocus: HomeFocus =
    groupParam === 'skz' || groupParam === 'twice' || groupParam === 'all'
      ? groupParam
      : 'all';

  return {
    page,
    group,
    homeFocus,
    memberId: !isNaN(memberParam) && memberParam >= 0 ? memberParam : 0,
    discTab: tabParam === 'hits' ? 'hits' : 'albums',
    albumIdx: null,
    lightstickColor: colorParam,
    lightstickMember: !isNaN(lsMemberParam) ? lsMemberParam : undefined,
  };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(parseInitialState);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseInitialState());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const syncUrl = (next: RouteState) => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('page', next.page);
      if (next.page === 'home') {
        url.searchParams.set('group', next.homeFocus);
      } else {
        url.searchParams.set('group', next.group);
      }
      if (next.page === 'member-detail') {
        url.searchParams.set('id', String(next.memberId));
      } else {
        url.searchParams.delete('id');
      }
      if (next.page === 'discography') {
        url.searchParams.set('tab', next.discTab);
      } else {
        url.searchParams.delete('tab');
      }
      window.history.pushState({}, '', url.toString());
    } catch {
      // ignore history errors
    }
  };

  const navigateTo = (
    page: PageId,
    opts?: {
      group?: GroupId;
      discTab?: DiscographySubTab;
      lightstickColor?: string;
      lightstickMember?: number;
      memberId?: number;
    }
  ) => {
    const nextGroup = opts?.group ?? route.group;
    if (opts?.group) saveGroup(opts.group);

    const next: RouteState = {
      page,
      group: nextGroup,
      homeFocus:
        page === 'home' && opts?.group
          ? opts.group
          : route.homeFocus,
      memberId: opts?.memberId ?? route.memberId,
      discTab: opts?.discTab ?? route.discTab,
      albumIdx: page === 'discography' ? null : route.albumIdx,
      lightstickColor: opts?.lightstickColor,
      lightstickMember: opts?.lightstickMember,
    };

    setRoute(next);
    syncUrl(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeHomeFocus = (focus: HomeFocus) => {
    const nextGroup: GroupId = focus === 'all' ? route.group : focus;
    if (focus === 'twice' || focus === 'skz') {
      saveGroup(focus);
    }
    const next: RouteState = {
      ...route,
      homeFocus: focus,
      group: nextGroup,
    };
    setRoute(next);
    syncUrl(next);
  };

  const handleChangeGroup = (group: GroupId) => {
    saveGroup(group);
    const next: RouteState = {
      ...route,
      group,
      memberId: 0,
      albumIdx: null,
      lightstickColor: undefined,
      lightstickMember: undefined,
    };
    setRoute(next);
    syncUrl(next);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {route.page === 'home' ? (
        <DualGroupHome
          focus={route.homeFocus}
          onChangeFocus={handleChangeHomeFocus}
          onNavigate={navigateTo}
        />
      ) : null}

      {route.page === 'group-history' ? (
        <GroupHistoryAwards
          group={route.group}
          onChangeGroup={handleChangeGroup}
          onNavigate={navigateTo}
        />
      ) : null}

      {route.page === 'members' ? (
        <MemberProfilesMascots
          group={route.group}
          selectedMemberId={route.memberId}
          onChangeGroup={handleChangeGroup}
          onSelectMember={(id) =>
            setRoute((prev) => ({ ...prev, memberId: id }))
          }
          onNavigate={navigateTo}
        />
      ) : null}

      {route.page === 'member-detail' ? (
        <MemberDetailProfile
          group={route.group}
          memberId={route.memberId}
          onChangeGroup={handleChangeGroup}
          onChangeMemberId={(id) =>
            setRoute((prev) => ({ ...prev, memberId: id }))
          }
          onNavigate={navigateTo}
        />
      ) : null}

      {route.page === 'discography' ? (
        <DiscographyFanchant
          group={route.group}
          subTab={route.discTab}
          selectedAlbumIdx={route.albumIdx}
          onChangeGroup={handleChangeGroup}
          onChangeSubTab={(discTab) =>
            setRoute((prev) => ({ ...prev, discTab }))
          }
          onSelectAlbum={(albumIdx) =>
            setRoute((prev) => ({ ...prev, albumIdx }))
          }
        />
      ) : null}

      {route.page === 'lightstick' ? (
        <LightstickSimulator
          key={`${route.group}-${route.lightstickColor ?? ''}-${route.lightstickMember ?? ''}`}
          group={route.group}
          initialColorId={route.lightstickColor}
          initialMemberIdx={route.lightstickMember}
          onChangeGroup={handleChangeGroup}
          onNavigate={navigateTo}
        />
      ) : null}

      <BottomNav
        activePage={route.page}
        onNavigate={(page) => navigateTo(page)}
      />
    </div>
  );
}
