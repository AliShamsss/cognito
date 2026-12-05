/* ==========================================================================
   Cognito — Comprehensive Cognitive Science M.Sc. Konkoor English Platform
   Apple HIG UI/UX + Mobile-First + Browser History + Leitner + Year Quiz + Grammar
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY      = 'cognito_arshad_state_v2';
  const LEGACY_KEY       = 'cognito_arshad_state_v1';
  const AUTH_STORAGE_KEY = 'cognito_auth_session_v1';
  const USER_CACHE_PFX   = 'cognito_user_cache_v1_';
  const LOCAL_ACCOUNTS_KEY = 'cognito_local_accounts_v1';
  const IDB_NAME         = 'cognito_durable_vault_v1';
  const IDB_STORE        = 'kv';
  const HOUR_MS          = 3600 * 1000;
  const DAY_MS           = 24 * HOUR_MS;
  const TELEGRAM_SUPPORT_ID = 'SeyedAliShamsZadeh';

  const DAILY_SLOTS_TARGET = 8;
  const MILESTONE_SLOTS_TARGET = 4;
  const VALID_LEITNER_STAGES = new Set([
    'known_initial',
    'daily',
    'day15',
    'day30',
    'day60',
    'day90',
    'graduated',
  ]);
  const LEITNER_STAGE_RANK = {
    daily: 1,
    day15: 2,
    day30: 3,
    day60: 4,
    day90: 5,
    graduated: 6,
    known_initial: 6,
  };

  const FA_AR_DIGITS_MAP = {
    '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
    '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
    '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
    '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
  };

  function normalizeDigitsAsciiClient(raw) {
    return String(raw || '').replace(/[۰-۹٠-٩]/g, (ch) => FA_AR_DIGITS_MAP[ch] || ch);
  }

  const defaultState = {
    theme: 'light',
    passageFontSize: 17,
    passageFontMode: 'serif',
    completedSections: {},
    inProgressAnswers: {},
    bookmarks: {},
    leitner: {},
    aiPendingMarks: {}, // { [wordId]: requestedAtMs } durable queue across restarts/reloads
    completedTips: {},  // { [tipId]: true }
    reportedImages: {}, // { [wordId]: reportedAtMs }
    vocabYearQuiz: {    // { completed: { [year]: { checked, correct, wrong, total, pct, completedAt } }, sessions: { [year]: {...} } }
      completed: {},
      sessions: {},
    },
    _updatedAtMap: {},
    _tombstones: {},
  };

  function safeCloneDefaultState() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function sanitizeStateObject(raw) {
    if (!raw || typeof raw !== 'object') return safeCloneDefaultState();
    const merged = Object.assign(safeCloneDefaultState(), raw);
    if (merged.theme !== 'light' && merged.theme !== 'dark') merged.theme = 'light';
    const pSize = Number(merged.passageFontSize);
    merged.passageFontSize = Number.isFinite(pSize) ? Math.max(14, Math.min(23, Math.round(pSize))) : 17;
    if (merged.passageFontMode !== 'serif' && merged.passageFontMode !== 'sans') merged.passageFontMode = 'serif';

    const dictFields = [
      'completedSections',
      'inProgressAnswers',
      'bookmarks',
      'aiPendingMarks',
      'completedTips',
      'reportedImages',
      '_updatedAtMap',
      '_tombstones',
    ];
    for (const f of dictFields) {
      if (!merged[f] || typeof merged[f] !== 'object' || Array.isArray(merged[f])) {
        merged[f] = {};
      }
    }
    if (!merged.vocabYearQuiz || typeof merged.vocabYearQuiz !== 'object') {
      merged.vocabYearQuiz = { completed: {}, sessions: {} };
    }
    if (!merged.vocabYearQuiz.completed || typeof merged.vocabYearQuiz.completed !== 'object') {
      merged.vocabYearQuiz.completed = {};
    }
    if (!merged.vocabYearQuiz.sessions || typeof merged.vocabYearQuiz.sessions !== 'object') {
      merged.vocabYearQuiz.sessions = {};
    }
    if (raw.vocabMastery && (!merged.leitner || Object.keys(merged.leitner).length === 0)) {
      merged.leitner = {};
      for (const [wid, st] of Object.entries(raw.vocabMastery)) {
        if (st === 'mastered') {
          merged.leitner[wid] = {
            stage: 'known_initial',
            startedAt: Date.now(),
            dailySlots: [],
            milestoneSlots: [null, null, null, null],
            dailySuccesses: 8,
            totalReviews: 1,
            lapses: 0,
            nextDueAt: null,
            lastReviewedAt: Date.now(),
          };
        }
      }
    }
    if (merged.leitner && typeof merged.leitner === 'object' && !Array.isArray(merged.leitner)) {
      const cleanLeitner = {};
      for (const wid of Object.keys(merged.leitner)) {
        const norm = normalizeLeitnerRecord(merged.leitner[wid]);
        if (norm) cleanLeitner[wid] = norm;
      }
      merged.leitner = cleanLeitner;
    } else {
      merged.leitner = {};
    }
    return merged;
  }

  function safeTimestampMs(val) {
    if (typeof val === 'number' && Number.isFinite(val) && val > 0) return Math.floor(val);
    if (typeof val === 'string' && val) {
      const parsed = Date.parse(val);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
      const num = Number(val);
      if (Number.isFinite(num) && num > 0) return Math.floor(num);
    }
    return 0;
  }

  function mergeUserStatesClient(baseRaw, incomingRaw) {
    const rawLa = (baseRaw && typeof baseRaw === 'object' && baseRaw.leitner && typeof baseRaw.leitner === 'object' && !Array.isArray(baseRaw.leitner))
      ? baseRaw.leitner
      : {};
    const rawLb = (incomingRaw && typeof incomingRaw === 'object' && incomingRaw.leitner && typeof incomingRaw.leitner === 'object' && !Array.isArray(incomingRaw.leitner))
      ? incomingRaw.leitner
      : {};
    const a = sanitizeStateObject(baseRaw);
    const b = sanitizeStateObject(incomingRaw);
    const upA = a._updatedAtMap || {};
    const upB = b._updatedAtMap || {};
    const tbA = a._tombstones || {};
    const tbB = b._tombstones || {};

    const mergedUp = {};
    for (const k of new Set([...Object.keys(upA), ...Object.keys(upB)])) {
      const ts = Math.max(safeTimestampMs(upA[k]), safeTimestampMs(upB[k]));
      if (ts > 0) mergedUp[k] = ts;
    }
    const mergedTb = {};
    for (const k of new Set([...Object.keys(tbA), ...Object.keys(tbB)])) {
      const ts = Math.max(safeTimestampMs(tbA[k]), safeTimestampMs(tbB[k]));
      if (ts > 0) mergedTb[k] = ts;
    }

    const pickPref = (field, nsKey, defaultVal) => {
      const ta = safeTimestampMs(upA[nsKey]);
      const tb = safeTimestampMs(upB[nsKey]);
      if (tb >= ta && tb > 0) return b[field];
      if (ta > tb) return a[field];
      if (b[field] !== defaultVal) return b[field];
      if (a[field] !== defaultVal) return a[field];
      return b[field];
    };

    const reconcileKey = (nsKey, bestUp, tDel) => {
      if (tDel > 0 && tDel >= bestUp) {
        delete mergedUp[nsKey];
        mergedTb[nsKey] = tDel;
        return true;
      }
      if (bestUp > tDel) {
        delete mergedTb[nsKey];
        if (bestUp > 0) mergedUp[nsKey] = bestUp;
      }
      return false;
    };

    const leitnerOut = {};
    for (const wid of new Set([...Object.keys(a.leitner), ...Object.keys(b.leitner)])) {
      const ra = a.leitner[wid] || null;
      const rb = b.leitner[wid] || null;
      const nsW = `leitner:${wid}`;
      const tDel = safeTimestampMs(mergedTb[nsW]);
      const origRa = (rawLa[wid] && typeof rawLa[wid] === 'object' && !Array.isArray(rawLa[wid])) ? rawLa[wid] : null;
      const origRb = (rawLb[wid] && typeof rawLb[wid] === 'object' && !Array.isArray(rawLb[wid])) ? rawLb[wid] : null;
      const ta = ra
        ? Math.max(safeTimestampMs(origRa && (origRa.lastReviewedAt || origRa.startedAt)), safeTimestampMs(upA[nsW]))
        : 0;
      const tb = rb
        ? Math.max(safeTimestampMs(origRb && (origRb.lastReviewedAt || origRb.startedAt)), safeTimestampMs(upB[nsW]))
        : 0;
      if (reconcileKey(nsW, Math.max(ta, tb), tDel)) continue;
      if (ra && rb) {
        const revA = Number(ra.totalReviews) || 0;
        const revB = Number(rb.totalReviews) || 0;
        const rkA = LEITNER_STAGE_RANK[ra.stage] || 0;
        const rkB = LEITNER_STAGE_RANK[rb.stage] || 0;
        const bWins = tb > ta || (tb === ta && (revB > revA || (revB === revA && rkB >= rkA)));
        leitnerOut[wid] = bWins ? rb : ra;
      } else if (rb) {
        leitnerOut[wid] = rb;
      } else if (ra) {
        leitnerOut[wid] = ra;
      }
    }

    const compSecOut = {};
    for (const sid of new Set([...Object.keys(a.completedSections), ...Object.keys(b.completedSections)])) {
      const ra = a.completedSections[sid] || null;
      const rb = b.completedSections[sid] || null;
      const nsS = `sec:${sid}`;
      const ta = ra ? Math.max(safeTimestampMs(upA[nsS]), safeTimestampMs(ra.completedAt)) : 0;
      const tb = rb ? Math.max(safeTimestampMs(upB[nsS]), safeTimestampMs(rb.completedAt)) : 0;
      const tDel = safeTimestampMs(mergedTb[nsS]);
      if (reconcileKey(nsS, Math.max(ta, tb), tDel)) continue;
      if (ra && rb) compSecOut[sid] = tb >= ta ? rb : ra;
      else if (rb) compSecOut[sid] = rb;
      else if (ra) compSecOut[sid] = ra;
    }

    const inprogOut = {};
    for (const sid of new Set([...Object.keys(a.inProgressAnswers), ...Object.keys(b.inProgressAnswers)])) {
      if (compSecOut[sid]) {
        const secDoneTs = Math.max(safeTimestampMs(mergedUp[`sec:${sid}`]), safeTimestampMs(compSecOut[sid].completedAt));
        const inprogTs = Math.max(safeTimestampMs(upA[`inprog:${sid}`]), safeTimestampMs(upB[`inprog:${sid}`]));
        if (secDoneTs >= inprogTs && secDoneTs > 0) continue;
      }
      const tSecDel = safeTimestampMs(mergedTb[`inprog:${sid}`]);
      const tSecUp = Math.max(safeTimestampMs(upA[`inprog:${sid}`]), safeTimestampMs(upB[`inprog:${sid}`]));
      const ma = a.inProgressAnswers[sid] || {};
      const mb = b.inProgressAnswers[sid] || {};
      const qMerged = {};
      for (const qk of new Set([...Object.keys(ma), ...Object.keys(mb)])) {
        const ns = `inprog:${sid}:${qk}`;
        const ta = qk in ma ? safeTimestampMs(upA[ns]) : 0;
        const tb = qk in mb ? safeTimestampMs(upB[ns]) : 0;
        const tDel = Math.max(safeTimestampMs(mergedTb[ns]), tSecDel);
        if (reconcileKey(ns, Math.max(ta, tb), tDel)) continue;
        if (qk in ma && qk in mb) qMerged[qk] = tb >= ta ? mb[qk] : ma[qk];
        else if (qk in mb) qMerged[qk] = mb[qk];
        else qMerged[qk] = ma[qk];
      }
      if (!(tSecDel >= tSecUp && tSecDel > 0 && Object.keys(qMerged).length === 0)) {
        inprogOut[sid] = qMerged;
      }
    }

    const mergeBoolMap = (field, pfx) => {
      const ma = a[field] || {};
      const mb = b[field] || {};
      const res = {};
      for (const k of new Set([...Object.keys(ma), ...Object.keys(mb)])) {
        if (!(ma[k] || mb[k])) continue;
        const nsK = `${pfx}:${k}`;
        let ta = ma[k] ? safeTimestampMs(upA[nsK]) : 0;
        let tb = mb[k] ? safeTimestampMs(upB[nsK]) : 0;
        if (ma[k] && ta === 0) ta = 1;
        if (mb[k] && tb === 0) tb = 1;
        const tDel = safeTimestampMs(mergedTb[nsK]);
        if (reconcileKey(nsK, Math.max(ta, tb), tDel)) continue;
        res[k] = true;
      }
      return res;
    };

    const mergeTsMap = (field, pfx) => {
      const ma = a[field] || {};
      const mb = b[field] || {};
      const res = {};
      for (const k of new Set([...Object.keys(ma), ...Object.keys(mb)])) {
        const nsK = `${pfx}:${k}`;
        const best = Math.max(safeTimestampMs(ma[k]), safeTimestampMs(mb[k]));
        if (best <= 0) continue;
        const tDel = safeTimestampMs(mergedTb[nsK]);
        if (reconcileKey(nsK, best, tDel)) continue;
        res[k] = best;
      }
      return res;
    };

    const qcompOut = {};
    const qca = a.vocabYearQuiz.completed || {};
    const qcb = b.vocabYearQuiz.completed || {};
    for (const yr of new Set([...Object.keys(qca), ...Object.keys(qcb)])) {
      const ra = qca[yr] || null;
      const rb = qcb[yr] || null;
      const nsQ = `qcomp:${yr}`;
      const ta = ra ? Math.max(safeTimestampMs(upA[nsQ]), safeTimestampMs(ra.completedAt)) : 0;
      const tb = rb ? Math.max(safeTimestampMs(upB[nsQ]), safeTimestampMs(rb.completedAt)) : 0;
      const tDel = safeTimestampMs(mergedTb[nsQ]);
      if (reconcileKey(nsQ, Math.max(ta, tb), tDel)) continue;
      if (ra && rb) qcompOut[yr] = tb >= ta ? rb : ra;
      else if (rb) qcompOut[yr] = rb;
      else if (ra) qcompOut[yr] = ra;
    }

    const qsessOut = {};
    const qsa = a.vocabYearQuiz.sessions || {};
    const qsb = b.vocabYearQuiz.sessions || {};
    for (const yr of new Set([...Object.keys(qsa), ...Object.keys(qsb)])) {
      const sa = qsa[yr] || null;
      const sb = qsb[yr] || null;
      const nsS = `qsess:${yr}`;
      const ta = sa ? Math.max(safeTimestampMs(upA[nsS]), safeTimestampMs(sa.startedAt)) : 0;
      const tb = sb ? Math.max(safeTimestampMs(upB[nsS]), safeTimestampMs(sb.startedAt)) : 0;
      const tDel = safeTimestampMs(mergedTb[nsS]);
      if (reconcileKey(nsS, Math.max(ta, tb), tDel)) continue;
      if (sa && sb) {
        if (safeTimestampMs(sa.startedAt) === safeTimestampMs(sb.startedAt)) {
          const chosen = Object.assign({}, tb >= ta ? sb : sa);
          chosen.answers = Object.assign({}, sa.answers || {}, sb.answers || {});
          chosen.finishedScreen = Boolean(sa.finishedScreen || sb.finishedScreen);
          qsessOut[yr] = chosen;
        } else {
          qsessOut[yr] = tb >= ta ? sb : sa;
        }
      } else if (sb) {
        qsessOut[yr] = sb;
      } else if (sa) {
        qsessOut[yr] = sa;
      }
    }

    let finalUp = mergedUp;
    if (Object.keys(finalUp).length > 4000) {
      finalUp = {};
      Object.keys(mergedUp).sort((x, y) => mergedUp[y] - mergedUp[x]).slice(0, 3500).forEach((k) => {
        finalUp[k] = mergedUp[k];
      });
    }
    let finalTb = mergedTb;
    if (Object.keys(finalTb).length > 2500) {
      finalTb = {};
      Object.keys(mergedTb).sort((x, y) => mergedTb[y] - mergedTb[x]).slice(0, 2000).forEach((k) => {
        finalTb[k] = mergedTb[k];
      });
    }

    return sanitizeStateObject({
      theme: pickPref('theme', 'pref:theme', 'light'),
      passageFontSize: pickPref('passageFontSize', 'pref:passageFontSize', 17),
      passageFontMode: pickPref('passageFontMode', 'pref:passageFontMode', 'serif'),
      completedSections: compSecOut,
      inProgressAnswers: inprogOut,
      bookmarks: mergeBoolMap('bookmarks', 'bm'),
      leitner: leitnerOut,
      aiPendingMarks: mergeTsMap('aiPendingMarks', 'aimark'),
      completedTips: mergeBoolMap('completedTips', 'tip'),
      reportedImages: mergeTsMap('reportedImages', 'imgrep'),
      vocabYearQuiz: { completed: qcompOut, sessions: qsessOut },
      _updatedAtMap: finalUp,
      _tombstones: finalTb,
    });
  }

  // IndexedDB Durable Secondary Mirror (survives localStorage quota pressure or partial clears)
  let _idbPromise = null;
  function openDurableIdb() {
    if (_idbPromise) return _idbPromise;
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    _idbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return _idbPromise;
  }

  function idbPut(key, val) {
    openDurableIdb().then((db) => {
      if (!db) return;
      try {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(JSON.parse(JSON.stringify(val)), key);
      } catch (_) {}
    });
  }

  function idbGet(key) {
    return openDurableIdb().then((db) => {
      if (!db) return null;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readonly');
          const req = tx.objectStore(IDB_STORE).get(key);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        } catch (_) {
          resolve(null);
        }
      });
    });
  }

  function loadAuthSessionMeta() {
    const fallbackClientId = 'cid_' + Math.random().toString(36).slice(2) + '_' + Date.now().toString(36);
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) {
        const fresh = { token: '', user: null, stateOwner: null, dirty: false, localVaultOnly: false, clientId: fallbackClientId };
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(fresh));
        return fresh;
      }
      const p = JSON.parse(raw);
      return {
        token: typeof p.token === 'string' ? p.token : '',
        user: p.user && typeof p.user.username === 'string'
          ? { username: p.user.username, isAdmin: Boolean(p.user.isAdmin) }
          : null,
        stateOwner: typeof p.stateOwner === 'string' ? p.stateOwner : null,
        dirty: Boolean(p.dirty),
        localVaultOnly: Boolean(p.localVaultOnly),
        clientId: typeof p.clientId === 'string' && p.clientId ? p.clientId : fallbackClientId,
      };
    } catch (_) {
      return { token: '', user: null, stateOwner: null, dirty: false, localVaultOnly: false, clientId: fallbackClientId };
    }
  }

  const persistedAuth = loadAuthSessionMeta();
  const authState = {
    token: persistedAuth.token,
    user: persistedAuth.user,
    stateOwner: persistedAuth.stateOwner,
    dirty: persistedAuth.dirty,
    localVaultOnly: persistedAuth.localVaultOnly,
    serverPublicMode: false,
    clientId: persistedAuth.clientId,
    syncing: false,
    pendingFollowUpPush: false,
    retryCount: 0,
    dirtyEntityKeys: new Set(),
    lastSavedAt: 0,
    syncError: '',
    pushTimer: null,
    localMutationSeq: 0,
    authTab: 'register', // 'register' | 'login'
    justRegisteredCreds: null,
    adminReportsSummary: [],
  };

  function persistAuthMeta() {
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({
        token: authState.token || '',
        user: authState.user || null,
        stateOwner: authState.stateOwner || null,
        dirty: Boolean(authState.dirty),
        localVaultOnly: Boolean(authState.localVaultOnly),
        clientId: authState.clientId,
      }));
    } catch (_) {}
  }

  let userState = loadState();

  function hydrateUserStateInPlace(nextObj) {
    const clean = sanitizeStateObject(nextObj);
    for (const k of Object.keys(userState)) {
      if (!(k in clean)) delete userState[k];
    }
    Object.assign(userState, clean);
  }

  function markEntityUpdated(nsKey, customTs = null) {
    if (!nsKey) return;
    if (!userState._updatedAtMap || typeof userState._updatedAtMap !== 'object') {
      userState._updatedAtMap = {};
    }
    const prevUp = safeTimestampMs(userState._updatedAtMap[nsKey]);
    const prevTb = userState._tombstones ? safeTimestampMs(userState._tombstones[nsKey]) : 0;
    const prevMax = Math.max(prevUp, prevTb);
    const baseTs = typeof customTs === 'number' && customTs > 0 ? Math.floor(customTs) : Date.now();
    const ts = Math.max(baseTs, prevMax + 1);
    userState._updatedAtMap[nsKey] = ts;
    if (userState._tombstones && userState._tombstones[nsKey]) {
      delete userState._tombstones[nsKey];
    }
    authState.dirtyEntityKeys.add(nsKey);
  }

  function markEntityDeleted(nsKey, customTs = null) {
    if (!nsKey) return;
    if (!userState._tombstones || typeof userState._tombstones !== 'object') {
      userState._tombstones = {};
    }
    const prevUp = userState._updatedAtMap ? safeTimestampMs(userState._updatedAtMap[nsKey]) : 0;
    const prevTb = safeTimestampMs(userState._tombstones[nsKey]);
    const prevMax = Math.max(prevUp, prevTb);
    const baseTs = typeof customTs === 'number' && customTs > 0 ? Math.floor(customTs) : Date.now();
    const ts = Math.max(baseTs, prevMax + 1);
    userState._tombstones[nsKey] = ts;
    if (userState._updatedAtMap && userState._updatedAtMap[nsKey]) {
      delete userState._updatedAtMap[nsKey];
    }
    authState.dirtyEntityKeys.add(nsKey);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
      if (!raw) return safeCloneDefaultState();
      return sanitizeStateObject(JSON.parse(raw));
    } catch (_) {
      return safeCloneDefaultState();
    }
  }

  function persistPerUserSnapshot(usernameRaw, stateObj) {
    if (!usernameRaw) return;
    const uKey = normalizeDigitsAsciiClient(usernameRaw).trim().toLowerCase();
    if (!uKey) return;
    try {
      localStorage.setItem(USER_CACHE_PFX + uKey, JSON.stringify(stateObj));
    } catch (_) {}
    idbPut('user_cache:' + uKey, stateObj);
  }

  function saveState(options = {}) {
    const serialized = JSON.stringify(userState);
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (_) {}

    idbPut('state_v2', userState);
    if (authState.user && authState.user.username) {
      persistPerUserSnapshot(authState.user.username, userState);
      if (authState.localVaultOnly) {
        updateLocalAccountVaultState(authState.user.username, userState);
      }
    }

    if (!options.fromServerSync && authState.token && authState.user && !authState.localVaultOnly) {
      authState.dirty = true;
      authState.localMutationSeq += 1;
      persistAuthMeta();
      scheduleCloudStatePush(options.immediateCloud ? 10 : 220);
    }
  }

  // Runtime View State
  const view = {
    tab: 'exams',              // 'exams' | 'vocab' | 'quiz' | 'tips'
    examsSubMode: 'by-year',   // 'by-year' | 'all-units'
    unitTypeFilter: 'all',
    selectedYear: null,
    activeSectionId: null,
    sectionSubmitted: false,
    showPassageFa: false,
    mobReaderMode: 'both',     // 'both' | 'passage' | 'questions'
    activeTimerSec: 0,
    timerInterval: null,
    timerPaused: false,

    // Vocabulary & Leitner (Leitner is the default primary view)
    vocabMode: 'leitner',      // 'leitner' | 'browse'
    leitnerStudying: false,    // true when inside active review/study session
    leitnerStudyDomain: 'all', // 'all' | 'general' | 'specialized' (for direct Leitner study launch)
    vocabDomainFilter: 'all',  // 'all' | 'general' | 'specialized' (for browse grid filter chips)
    leitnerSubTab: 'auto',
    leitnerRevealed: false,
    leitnerNewCursor: 0,
    leitnerSession: null,
    vocabTierFilter: 'all',
    vocabYearFilter: 'all',
    vocabMasteryFilter: 'all',
    vocabSearch: '',
    vocabVisibleCount: 48,

    // 4-Choice Year-by-Year Vocabulary Quiz Tab
    quizYear: null,
    quizState: null,

    // Grammar & Strategy Progressive-Disclosure & Course State
    tipsMode: 'browse',        // 'browse' | 'course' | 'topic' | 'concepts'
    tipsCategory: 'all',
    tipsSearch: '',
    activeTipId: null,         // For 'topic' dedicated page
    courseStepOrder: 1,        // 1..20 for 'course' step-by-step mode
    practiceAnswers: {},       // { [testKey]: optIdx }

    // Active Modal synced with History
    modalType: null,           // null | 'word' | 'concept' | 'spotlight'
    modalPayload: null,
  };

  let internalHistoryDepth = 0;
  let isHandlingPopState = false;
  const VOCAB_BROWSE_BATCH_SIZE = 48;
  const LEITNER_LIST_BATCH_SIZE = 60;
  let activeVocabObserver = null;
  const preloadedImageUrls = new Set();

  // Data Accessors
  const getExams    = () => (window.COGNITO_EXAMS || []);
  const getVocab    = () => (window.COGNITO_VOCAB || []);
  const getTips     = () => (window.COGNITO_TIPS || []);
  const getConcepts = () => (window.COGNITO_CONCEPTS || []);

  const vocabByWord = new Map();
  const conceptById = new Map();
  const tipById     = new Map();

  function indexAllData() {
    vocabByWord.clear();
    for (const item of getVocab()) {
      vocabByWord.set(item.id.toLowerCase(), item);
      vocabByWord.set(item.word.toLowerCase(), item);
    }
    conceptById.clear();
    for (const c of getConcepts()) {
      conceptById.set(c.id, c);
    }
    tipById.clear();
    for (const t of getTips()) {
      tipById.set(t.id, t);
    }
  }

  function getVocabYearsList() {
    const yearSet = new Set(getExams().map((e) => Number(e.year)).filter(Boolean));
    for (const w of getVocab()) {
      if (Array.isArray(w.years)) {
        for (const y of w.years) {
          if (Number(y)) yearSet.add(Number(y));
        }
      }
    }
    return Array.from(yearSet).sort((a, b) => b - a);
  }

  // ==========================================================================
  // URL HASH + BROWSER HISTORY ROUTER
  // ==========================================================================
  function buildHashFromView() {
    let path = '#/exams';
    if (view.tab === 'exams') {
      if (view.selectedYear && view.activeSectionId) {
        path = `#/exams/${view.selectedYear}/${encodeURIComponent(view.activeSectionId)}`;
      } else if (view.selectedYear) {
        path = `#/exams/${view.selectedYear}`;
      } else if (view.examsSubMode === 'all-units') {
        path = '#/exams/catalog';
      } else {
        path = '#/exams';
      }
    } else if (view.tab === 'vocab') {
      if (view.vocabMode === 'browse') {
        path = view.vocabYearFilter !== 'all' ? `#/vocab/all/${view.vocabYearFilter}` : '#/vocab/all';
        if (view.vocabDomainFilter && view.vocabDomainFilter !== 'all') {
          path += `?domain=${encodeURIComponent(view.vocabDomainFilter)}`;
        }
      } else {
        path = view.vocabYearFilter !== 'all' ? `#/vocab/${view.vocabYearFilter}` : '#/vocab';
      }
    } else if (view.tab === 'quiz') {
      path = view.quizYear ? `#/quiz/${view.quizYear}` : '#/quiz';
    } else if (view.tab === 'tips') {
      if (view.tipsMode === 'topic' && view.activeTipId) {
        path = `#/tips/topic/${encodeURIComponent(view.activeTipId)}`;
      } else if (view.tipsMode === 'course') {
        path = `#/tips/course/${view.courseStepOrder || 1}`;
      } else if (view.tipsMode === 'concepts') {
        path = '#/tips/concepts';
      } else if (view.tipsCategory !== 'all') {
        path = `#/tips/cat/${view.tipsCategory}`;
      } else {
        path = '#/tips';
      }
    }

    const qSep = path.includes('?') ? '&' : '?';
    if (view.modalType === 'word' && view.modalPayload) {
      path += `${qSep}word=${encodeURIComponent(view.modalPayload)}`;
    } else if (view.modalType === 'concept' && view.modalPayload) {
      path += `${qSep}concept=${encodeURIComponent(view.modalPayload)}`;
    } else if (view.modalType === 'spotlight') {
      path += `${qSep}search=1`;
    }
    return path;
  }

  function applyHashToView(hashStr) {
    const raw = (hashStr || '#/exams').replace(/^#\/?/, '');
    const [pathPart, queryPart] = raw.split('?');
    const segs = pathPart.split('/').filter(Boolean);

    view.modalType = null;
    view.modalPayload = null;
    if (queryPart) {
      const params = new URLSearchParams(queryPart);
      if (params.get('domain')) {
        const d = params.get('domain');
        if (d === 'general' || d === 'specialized' || d === 'all') {
          view.vocabDomainFilter = d;
        }
      }
      if (params.get('word')) {
        view.modalType = 'word';
        view.modalPayload = params.get('word');
      } else if (params.get('concept')) {
        view.modalType = 'concept';
        view.modalPayload = params.get('concept');
      } else if (params.get('search')) {
        view.modalType = 'spotlight';
      } else if (params.get('contact')) {
        view.modalType = 'contact';
      }
    }

    const rootSeg = segs[0] || 'exams';
    if (rootSeg === 'exams') {
      view.tab = 'exams';
      if (segs[1] === 'catalog') {
        view.examsSubMode = 'all-units';
        view.selectedYear = null;
        view.activeSectionId = null;
      } else if (segs[1] && !isNaN(Number(segs[1]))) {
        const yr = Number(segs[1]);
        if (!findExam(yr)) {
          view.examsSubMode = 'by-year';
          view.selectedYear = null;
          view.activeSectionId = null;
          stopTimer();
        } else {
          view.selectedYear = yr;
          if (segs[2]) {
            const secId = decodeURIComponent(segs[2]);
            if (!findSection(yr, secId)) {
              view.activeSectionId = null;
              stopTimer();
            } else {
              const prevSecId = view.activeSectionId;
              view.activeSectionId = secId;
              if (prevSecId !== secId) {
                view.showPassageFa = false;
                view.mobReaderMode = 'both';
                const existingDone = userState.completedSections[secId];
                if (existingDone) {
                  view.sectionSubmitted = true;
                  view.activeTimerSec = existingDone.elapsedSec || 0;
                  stopTimer();
                } else {
                  view.sectionSubmitted = false;
                  startSectionTimer(0);
                }
              }
            }
          } else {
            view.activeSectionId = null;
            stopTimer();
          }
        }
      } else {
        view.examsSubMode = 'by-year';
        view.selectedYear = null;
        view.activeSectionId = null;
        stopTimer();
      }
    } else if (rootSeg === 'vocab') {
      if (segs[1] === 'quiz') {
        view.tab = 'quiz';
        view.quizYear = (segs[2] && !isNaN(Number(segs[2]))) ? Number(segs[2]) : null;
      } else if (segs[1] === 'all' || segs[1] === 'browse') {
        view.tab = 'vocab';
        view.vocabMode = 'browse';
        view.vocabYearFilter = (segs[2] && !isNaN(Number(segs[2]))) ? String(Number(segs[2])) : 'all';
      } else {
        view.tab = 'vocab';
        view.vocabMode = 'leitner';
        if (segs[1] && !isNaN(Number(segs[1]))) {
          view.vocabYearFilter = String(Number(segs[1]));
        } else if (segs[1] === 'leitner' && segs[2] && !isNaN(Number(segs[2]))) {
          view.vocabYearFilter = String(Number(segs[2]));
        } else if (!segs[1]) {
          view.vocabYearFilter = 'all';
        }
      }
    } else if (rootSeg === 'quiz') {
      view.tab = 'quiz';
      view.quizYear = (segs[1] && !isNaN(Number(segs[1]))) ? Number(segs[1]) : null;
    } else if (rootSeg === 'tips') {
      view.tab = 'tips';
      if (segs[1] === 'topic' && segs[2]) {
        view.tipsMode = 'topic';
        view.activeTipId = decodeURIComponent(segs[2]);
      } else if (segs[1] === 'course') {
        view.tipsMode = 'course';
        view.courseStepOrder = segs[2] ? Math.max(1, Number(segs[2]) || 1) : (view.courseStepOrder || 1);
      } else if (segs[1] === 'concepts') {
        view.tipsMode = 'concepts';
      } else if (segs[1] === 'cat' && segs[2]) {
        view.tipsMode = 'browse';
        view.tipsCategory = segs[2];
      } else if (segs[1] && ['grammar', 'reading', 'strategy', 'morphology'].includes(segs[1])) {
        view.tipsMode = 'browse';
        view.tipsCategory = segs[1];
      } else {
        view.tipsMode = 'browse';
        view.tipsCategory = 'all';
      }
    } else if (rootSeg === 'contact') {
      view.tab = view.tab || 'exams';
      view.modalType = 'contact';
      view.modalPayload = null;
    } else {
      view.tab = 'exams';
      view.selectedYear = null;
      view.activeSectionId = null;
    }
  }

  function pushRoute(scrollTop = true) {
    if (isHandlingPopState) return;
    const nextHash = buildHashFromView();
    if (window.location.hash !== nextHash) {
      window.history.pushState({ depth: ++internalHistoryDepth }, '', nextHash);
      if (scrollTop && !view.modalType) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }

  function navigateSmartBack(fallbackFn) {
    if (internalHistoryDepth > 0) {
      window.history.back();
    } else {
      fallbackFn();
      pushRoute(true);
      render();
    }
  }

  // ==========================================================================
  // LEITNER ALGORITHM ENGINE (12 Slots: 8 Daily Slots + Day 15 / Day 30 / Day 60 / Day 90)
  // ==========================================================================
  function normalizeLeitnerRecord(rawRec) {
    if (!rawRec || typeof rawRec !== 'object' || Array.isArray(rawRec)) return null;
    const rec = Object.assign({}, rawRec);
    const now = Date.now();
    rec.startedAt = (typeof rec.startedAt === 'number' && Number.isFinite(rec.startedAt) && rec.startedAt > 0)
      ? rec.startedAt
      : now;
    rec.lastReviewedAt = (typeof rec.lastReviewedAt === 'number' && Number.isFinite(rec.lastReviewedAt) && rec.lastReviewedAt > 0)
      ? rec.lastReviewedAt
      : rec.startedAt;
    rec.lapses = Math.max(0, Math.floor(Number(rec.lapses) || 0));
    rec.totalReviews = Math.max(1, Math.floor(Number(rec.totalReviews) || 1));

    const hasValidStage = VALID_LEITNER_STAGES.has(rec.stage);
    if (!hasValidStage) {
      rec.stage = 'daily';
    }

    const hasValidDaily = Array.isArray(rec.dailySlots);
    const rawMs = Array.isArray(rec.milestoneSlots)
      ? rec.milestoneSlots.map((s) => (s === 'tick' || s === 'cross' ? s : null))
      : [];
    while (rawMs.length < MILESTONE_SLOTS_TARGET) rawMs.push(null);
    const paddedMilestones = rawMs.slice(0, MILESTONE_SLOTS_TARGET);

    if (hasValidDaily && hasValidStage) {
      rec.dailySlots = rec.dailySlots
        .filter((s) => s === 'tick' || s === 'cross')
        .slice(0, DAILY_SLOTS_TARGET);
      rec.milestoneSlots = paddedMilestones;
    } else {
      // Seamless migration for legacy or malformed records
      if (rec.stage === 'known_initial') {
        rec.dailySlots = [];
        rec.milestoneSlots = [null, null, null, null];
      } else if (rec.stage === 'graduated') {
        rec.dailySlots = Array(DAILY_SLOTS_TARGET).fill('tick');
        rec.milestoneSlots = ['tick', 'tick', 'tick', 'tick'];
      } else if (rec.stage === 'day90') {
        rec.dailySlots = Array(DAILY_SLOTS_TARGET).fill('tick');
        rec.milestoneSlots = ['tick', 'tick', 'tick', paddedMilestones[3] === 'cross' ? 'cross' : null];
      } else if (rec.stage === 'day60') {
        rec.dailySlots = Array(DAILY_SLOTS_TARGET).fill('tick');
        rec.milestoneSlots = ['tick', 'tick', paddedMilestones[2] === 'cross' ? 'cross' : null, null];
      } else if (rec.stage === 'day30') {
        rec.dailySlots = Array(DAILY_SLOTS_TARGET).fill('tick');
        rec.milestoneSlots = ['tick', paddedMilestones[1] === 'cross' ? 'cross' : null, null, null];
      } else if (rec.stage === 'day15') {
        rec.dailySlots = Array(DAILY_SLOTS_TARGET).fill('tick');
        rec.milestoneSlots = [paddedMilestones[0] === 'cross' ? 'cross' : null, null, null, null];
      } else {
        rec.stage = 'daily';
        const cleanDaily = hasValidDaily
          ? rec.dailySlots.filter((s) => s === 'tick' || s === 'cross').slice(0, DAILY_SLOTS_TARGET)
          : [];
        if (cleanDaily.length > 0) {
          rec.dailySlots = cleanDaily;
        } else {
          const ticks = Math.min(DAILY_SLOTS_TARGET, 1 + Math.max(0, Math.floor(Number(rec.dailySuccesses) || 0)));
          const crosses = Math.min(DAILY_SLOTS_TARGET - ticks, rec.lapses);
          rec.dailySlots = [
            ...Array(ticks).fill('tick'),
            ...Array(crosses).fill('cross'),
          ];
        }
        rec.milestoneSlots = [null, null, null, null];
      }
    }

    // Enforce cross-field 12-slot Leitner invariants regardless of source
    if (rec.stage === 'known_initial') {
      rec.dailySlots = [];
      rec.milestoneSlots = [null, null, null, null];
      rec.dailySuccesses = DAILY_SLOTS_TARGET;
      rec.nextDueAt = null;
      rec._normalizedV3 = true;
      return rec;
    }

    if (rec.stage === 'graduated') {
      rec.dailySlots = Array(DAILY_SLOTS_TARGET).fill('tick');
      rec.milestoneSlots = ['tick', 'tick', 'tick', 'tick'];
      rec.dailySuccesses = DAILY_SLOTS_TARGET;
      rec.nextDueAt = null;
      rec._normalizedV3 = true;
      return rec;
    }

    if (rec.stage === 'daily') {
      if (rec.dailySlots.length === 0) {
        rec.dailySlots = ['tick'];
      } else {
        // Day 1 entering cycle always records a tick in Slot 1 (8 crosses is impossible)
        rec.dailySlots[0] = 'tick';
      }
      if (rec.dailySlots.length === DAILY_SLOTS_TARGET && !rec.dailySlots.includes('cross')) {
        rec.stage = 'day15';
      } else {
        rec.milestoneSlots = [null, null, null, null];
      }
    }

    if (rec.stage === 'day15') {
      rec.dailySlots = Array(DAILY_SLOTS_TARGET).fill('tick');
      rec.milestoneSlots = [rec.milestoneSlots[0] === 'cross' ? 'cross' : null, null, null, null];
    } else if (rec.stage === 'day30') {
      rec.dailySlots = Array(DAILY_SLOTS_TARGET).fill('tick');
      rec.milestoneSlots = ['tick', rec.milestoneSlots[1] === 'cross' ? 'cross' : null, null, null];
    } else if (rec.stage === 'day60') {
      rec.dailySlots = Array(DAILY_SLOTS_TARGET).fill('tick');
      rec.milestoneSlots = ['tick', 'tick', rec.milestoneSlots[2] === 'cross' ? 'cross' : null, null];
    } else if (rec.stage === 'day90') {
      rec.dailySlots = Array(DAILY_SLOTS_TARGET).fill('tick');
      rec.milestoneSlots = ['tick', 'tick', 'tick', rec.milestoneSlots[3] === 'cross' ? 'cross' : null];
    }

    rec.dailySuccesses = rec.dailySlots.filter((s) => s === 'tick').length;

    // Active in-box stages must always carry a finite positive nextDueAt so they never become unreviewable ghosts
    if (typeof rec.nextDueAt !== 'number' || !Number.isFinite(rec.nextDueAt) || rec.nextDueAt <= 0) {
      if (rec.stage === 'day15') rec.nextDueAt = rec.startedAt + 14 * DAY_MS;
      else if (rec.stage === 'day30') rec.nextDueAt = rec.startedAt + 29 * DAY_MS;
      else if (rec.stage === 'day60') rec.nextDueAt = rec.startedAt + 59 * DAY_MS;
      else if (rec.stage === 'day90') rec.nextDueAt = rec.startedAt + 89 * DAY_MS;
      else rec.nextDueAt = rec.lastReviewedAt + DAY_MS;
    }
    rec._normalizedV3 = true;
    return rec;
  }

  function getWordLeitnerRecord(wordId) {
    const raw = userState.leitner[wordId];
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      if (raw !== undefined) delete userState.leitner[wordId];
      return null;
    }
    if (
      !raw._normalizedV3
      || !VALID_LEITNER_STAGES.has(raw.stage)
      || !Array.isArray(raw.dailySlots)
      || !Array.isArray(raw.milestoneSlots)
      || raw.milestoneSlots.length !== MILESTONE_SLOTS_TARGET
    ) {
      userState.leitner[wordId] = normalizeLeitnerRecord(raw);
      return userState.leitner[wordId];
    }
    return raw;
  }

  function isWordMasteredOrKnown(wordId) {
    const r = getWordLeitnerRecord(wordId);
    return Boolean(r && (r.stage === 'known_initial' || r.stage === 'graduated'));
  }

  function isWordInLeitnerBox(wordId) {
    const r = getWordLeitnerRecord(wordId);
    return Boolean(
      r && (
        r.stage === 'daily'
        || r.stage === 'day15'
        || r.stage === 'day30'
        || r.stage === 'day60'
        || r.stage === 'day90'
      )
    );
  }

  function isWordDueNow(wordId, now = Date.now()) {
    const r = getWordLeitnerRecord(wordId);
    if (!r || typeof r.nextDueAt !== 'number') return false;
    if (r.stage === 'known_initial' || r.stage === 'graduated') return false;
    return now >= r.nextDueAt;
  }

  // Day 1 is startedAt; Day K is startedAt + (K - 1) * DAY_MS, always at least 1 day after `now` (Q2)
  function computeMilestoneDueAt(startedAt, targetDayNum, now) {
    const baseStart = typeof startedAt === 'number' && startedAt > 0 ? startedAt : now;
    const targetFromDay1 = baseStart + (targetDayNum - 1) * DAY_MS;
    return Math.max(targetFromDay1, now + DAY_MS);
  }

  function handleInitialEncounter(wordId, alreadyKnows, customNow = null) {
    const now = typeof customNow === 'number' ? customNow : Date.now();
    if (alreadyKnows) {
      userState.leitner[wordId] = {
        stage: 'known_initial',
        startedAt: now,
        dailySlots: [],
        milestoneSlots: [null, null, null, null],
        dailySuccesses: DAILY_SLOTS_TARGET,
        totalReviews: 1,
        lapses: 0,
        nextDueAt: null,
        lastReviewedAt: now,
        _normalizedV3: true,
      };
    } else {
      // Day 1: Entering the Leitner cycle puts the 1st tick in Slot 1 immediately
      userState.leitner[wordId] = {
        stage: 'daily',
        startedAt: now,
        dailySlots: ['tick'],
        milestoneSlots: [null, null, null, null],
        dailySuccesses: 1,
        totalReviews: 1,
        lapses: 0,
        nextDueAt: now + DAY_MS,
        lastReviewedAt: now,
        _normalizedV3: true,
      };
    }
    markEntityUpdated(`leitner:${wordId}`, now);
    saveState();
  }

  function handleLeitnerReview(wordId, remembered, customNow = null) {
    const now = typeof customNow === 'number' ? customNow : Date.now();
    let rec = getWordLeitnerRecord(wordId);
    if (!rec || rec.stage === 'known_initial' || rec.stage === 'graduated') {
      handleInitialEncounter(wordId, remembered, now);
      return;
    }

    rec = normalizeLeitnerRecord(rec);
    userState.leitner[wordId] = rec;
    rec.totalReviews = (rec.totalReviews || 0) + 1;
    rec.lastReviewedAt = now;

    if (rec.stage === 'daily') {
      if (rec.dailySlots.length < DAILY_SLOTS_TARGET) {
        // Days 2..8: fill next empty box in the first 8 daily slots with tick or cross
        rec.dailySlots.push(remembered ? 'tick' : 'cross');
        if (!remembered) {
          rec.lapses = (rec.lapses || 0) + 1;
        }
      } else {
        // Day 9+ when all 8 boxes are filled and at least one cross remains:
        // Knowing converts one cross into a tick; not knowing leaves crosses intact for tomorrow
        if (remembered) {
          const crossIdx = rec.dailySlots.indexOf('cross');
          if (crossIdx !== -1) {
            rec.dailySlots[crossIdx] = 'tick';
          }
        } else {
          rec.lapses = (rec.lapses || 0) + 1;
        }
      }

      rec.dailySuccesses = rec.dailySlots.filter((s) => s === 'tick').length;
      const allEightTicksComplete =
        rec.dailySlots.length === DAILY_SLOTS_TARGET && !rec.dailySlots.includes('cross');

      if (allEightTicksComplete) {
        rec.stage = 'day15';
        rec.nextDueAt = computeMilestoneDueAt(rec.startedAt, 15, now);
      } else {
        rec.stage = 'daily';
        rec.nextDueAt = now + DAY_MS;
      }
    } else if (rec.stage === 'day15') {
      // Slot 9 (Day 15 milestone)
      if (remembered) {
        rec.milestoneSlots[0] = 'tick';
        rec.stage = 'day30';
        rec.nextDueAt = computeMilestoneDueAt(rec.startedAt, 30, now);
      } else {
        rec.milestoneSlots[0] = 'cross';
        rec.lapses = (rec.lapses || 0) + 1;
        rec.nextDueAt = now + DAY_MS;
      }
    } else if (rec.stage === 'day30') {
      // Slot 10 (Day 30 milestone)
      if (remembered) {
        rec.milestoneSlots[1] = 'tick';
        rec.stage = 'day60';
        rec.nextDueAt = computeMilestoneDueAt(rec.startedAt, 60, now);
      } else {
        rec.milestoneSlots[1] = 'cross';
        rec.lapses = (rec.lapses || 0) + 1;
        rec.nextDueAt = now + DAY_MS;
      }
    } else if (rec.stage === 'day60') {
      // Slot 11 (Day 60 milestone)
      if (remembered) {
        rec.milestoneSlots[2] = 'tick';
        rec.stage = 'day90';
        rec.nextDueAt = computeMilestoneDueAt(rec.startedAt, 90, now);
      } else {
        rec.milestoneSlots[2] = 'cross';
        rec.lapses = (rec.lapses || 0) + 1;
        rec.nextDueAt = now + DAY_MS;
      }
    } else if (rec.stage === 'day90') {
      // Slot 12 (Day 90 milestone -> Final Graduation)
      if (remembered) {
        rec.milestoneSlots[3] = 'tick';
        rec.stage = 'graduated';
        rec.nextDueAt = null;
      } else {
        rec.milestoneSlots[3] = 'cross';
        rec.lapses = (rec.lapses || 0) + 1;
        rec.nextDueAt = now + DAY_MS;
      }
    }
    markEntityUpdated(`leitner:${wordId}`, now);
    saveState();
  }

  function setWordLearningStatusFromModal(wordId, knows, customNow = null) {
    if (!wordId) return;
    const sess = view.leitnerStudying ? view.leitnerSession : null;
    const inActiveSession = Boolean(sess && Array.isArray(sess.wordIds) && sess.wordIds.includes(wordId));
    if (inActiveSession && !sess.history[wordId]) {
      const preSnap = userState.leitner[wordId]
        ? JSON.parse(JSON.stringify(userState.leitner[wordId]))
        : null;
      sess.history[wordId] = {
        prevRecord: preSnap,
        wasInitial: !isWordInLeitnerBox(wordId),
        chosen: knows ? 'yes' : 'no',
      };
    }

    if (knows) {
      // Mark as known (removes from active Leitner cycle if it was accidentally added)
      handleInitialEncounter(wordId, true, customNow);
    } else {
      // Enter Leitner cycle if not already in it; preserve existing ticks if already in cycle
      if (!isWordInLeitnerBox(wordId)) {
        handleInitialEncounter(wordId, false, customNow);
      }
    }

    if (inActiveSession && sess.history[wordId]) {
      sess.history[wordId].chosen = knows ? 'yes' : 'no';
    }
  }

  function formatRemainingTimeFa(targetMs, now = Date.now()) {
    const diff = targetMs - now;
    if (diff <= 0) return 'هم‌اکنون موعد مرور است';
    const totalHours = Math.ceil(diff / HOUR_MS);
    if (totalHours < 24) return `${toFa(totalHours)} ساعت دیگر`;
    const days = Math.floor(totalHours / 24);
    const remHours = totalHours % 24;
    if (remHours === 0 || days >= 4) return `${toFa(days)} روز دیگر`;
    return `${toFa(days)} روز و ${toFa(remHours)} ساعت دیگر`;
  }

  function getStageBadgeInfo(rawRec) {
    const rec = normalizeLeitnerRecord(rawRec);
    if (!rec) return { label: 'واژهٔ جدید (بررسی‌نشده)', cls: 'vocabulary' };
    if (rec.stage === 'known_initial') return { label: 'بلدم (خارج از چرخهٔ لایتنر) ✅', cls: 'passage' };
    if (rec.stage === 'graduated') return { label: 'تثبیت نهایی ۱۲ تیک (روز ۹۰) ✅', cls: 'passage' };
    if (rec.stage === 'daily') {
      const ticks = rec.dailySlots.filter((s) => s === 'tick').length;
      const crosses = rec.dailySlots.filter((s) => s === 'cross').length;
      if (crosses > 0) {
        return { label: `چرخهٔ روزانه: ${toFa(ticks)} تیک ✓ و ${toFa(crosses)} ضربدر ✗`, cls: 'cloze' };
      }
      return { label: `چرخهٔ روزانه: ${toFa(ticks)} از ۸ تیک ✓`, cls: 'cloze' };
    }
    if (rec.stage === 'day15') {
      return {
        label: rec.milestoneSlots[0] === 'cross'
          ? 'خانهٔ ۹ (روز ۱۵): ضربدر ✗ — نیازمند مرور مجدد'
          : 'خانهٔ ۹ · ایستگاه تثبیت روز ۱۵',
        cls: 'vocabulary',
      };
    }
    if (rec.stage === 'day30') {
      return {
        label: rec.milestoneSlots[1] === 'cross'
          ? 'خانهٔ ۱۰ (روز ۳۰): ضربدر ✗ — نیازمند مرور مجدد'
          : 'خانهٔ ۱۰ · ایستگاه تثبیت روز ۳۰',
        cls: 'vocabulary',
      };
    }
    if (rec.stage === 'day60') {
      return {
        label: rec.milestoneSlots[2] === 'cross'
          ? 'خانهٔ ۱۱ (روز ۶۰): ضربدر ✗ — نیازمند مرور مجدد'
          : 'خانهٔ ۱۱ · ایستگاه تثبیت روز ۶۰',
        cls: 'vocabulary',
      };
    }
    if (rec.stage === 'day90') {
      return {
        label: rec.milestoneSlots[3] === 'cross'
          ? 'خانهٔ ۱۲ (روز ۹۰): ضربدر ✗ — نیازمند مرور مجدد'
          : 'خانهٔ ۱۲ · ایستگاه نهایی روز ۹۰',
        cls: 'vocabulary',
      };
    }
    return { label: 'در حال مرور در لایتنر', cls: 'cloze' };
  }

  // ==========================================================================
  // General Formatting Helpers
  // ==========================================================================
  const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  function toFa(val) {
    if (val === null || val === undefined) return '';
    return String(val).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRichEnglish(raw) {
    if (!raw) return '';
    let safe = escapeHtml(raw);
    safe = safe
      .replace(/&lt;u&gt;([\s\S]*?)&lt;\/u&gt;/gi, '<u>$1</u>')
      .replace(/&lt;b&gt;([\s\S]*?)&lt;\/b&gt;/gi, '<b>$1</b>')
      .replace(/&lt;i&gt;([\s\S]*?)&lt;\/i&gt;/gi, '<i>$1</i>')
      .replace(/&lt;br\s*\/?&gt;/gi, '<br/>')
      .replace(/\[([1-4])\]/g, '<span class="insertion-marker">[$1]</span>');
    return safe;
  }

  // Supports **bold**, *italic*, newlines, AND [[concept-id|متن کلیک‌پذیر]] inline concept chips!
  function formatExplanationFa(raw) {
    if (!raw) return '';
    let safe = escapeHtml(raw);
    safe = safe
      .replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/gi, '<button type="button" class="concept-inline-link" data-open-concept="$1">$2 ⓘ</button>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code class="ltr" style="display:inline-block;padding:1px 6px;border-radius:5px;background:var(--bg-secondary);font-size:0.86em;">$1</code>')
      .replace(/\n/g, '<br/>');
    return safe;
  }

  function highlightTargetWord(sentence, word) {
    const safeSent = escapeHtml(sentence);
    if (!word) return safeSent;
    const stem = word.length > 4 ? word.slice(0, -1) : word;
    try {
      const re = new RegExp(`(\\b${stem}[a-zA-Z]*\\b)`, 'gi');
      return safeSent.replace(re, '<strong style="color:var(--apple-blue); text-decoration:underline; text-underline-offset:3px;">$1</strong>');
    } catch (_) {
      return safeSent;
    }
  }

  // ==========================================================================
  // Smart Konkoor Context Resolver (Exact Stem / Option / Passage + Translation)
  // ==========================================================================
  const KONKOOR_IRREGULAR_FORMS = {
    account: '(?:account|accounts|accounted|accounting)',
    curriculum: '(?:curriculum|curriculums|curricula)',
    criterion: '(?:criterion|criteria)',
    phenomenon: '(?:phenomenon|phenomena)',
    hypothesis: '(?:hypothesis|hypotheses)',
    stimulus: '(?:stimulus|stimuli)',
    deal: '(?:deal|deals|dealt|dealing)',
    take: '(?:take|takes|took|taken|taking)',
    make: '(?:make|makes|made|making)',
    owe: '(?:owe|owes|owed|owing)',
    cope: '(?:cope|copes|coped|coping)',
    give: '(?:give|gives|gave|given|giving)',
    hold: '(?:hold|holds|held|holding)',
    keep: '(?:keep|keeps|kept|keeping)',
    lead: '(?:lead|leads|led|leading)',
    set: '(?:set|sets|setting)',
    put: '(?:put|puts|putting)',
    bring: '(?:bring|brings|brought|bringing)',
    come: '(?:come|comes|came|coming)',
    go: '(?:go|goes|went|gone|going)',
    run: '(?:run|runs|ran|running)',
    stand: '(?:stand|stands|stood|standing)',
    draw: '(?:draw|draws|drew|drawn|drawing)',
    fall: '(?:fall|falls|fell|fallen|falling)',
    break: '(?:break|breaks|broke|broken|breaking)',
  };

  function escapeRegExpStr(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function konkoorTokenToPattern(rawTok) {
    const clean = String(rawTok || '').toLowerCase().replace(/^[-'’]+|[-'’]+$/g, '');
    if (!clean) return '';
    if (clean === 'a' || clean === 'an') {
      return "(?:a|an|my|his|her|their|our|your|its|one['’]s)";
    }
    if (clean === "one's" || clean === 'one’s' || clean === 'ones') {
      return "(?:one['’]s|his|her|their|its|your|my|our)";
    }
    if (clean.endsWith("'s") || clean.endsWith('’s')) {
      const base = escapeRegExpStr(clean.slice(0, -2));
      return `${base}(?:['’]s|s['’])?`;
    }
    if (KONKOOR_IRREGULAR_FORMS[clean]) return KONKOOR_IRREGULAR_FORMS[clean];
    const esc = escapeRegExpStr(clean).replace(/['’]/g, "['’]");
    if (clean.length <= 2) return esc;
    if (clean.length <= 4) {
      const lastCh = escapeRegExpStr(clean.slice(-1));
      return `(?:${esc}(?:s|es|ed|d|ing|er|est|ly)?|${esc}${lastCh}(?:ed|ing|er|est))`;
    }
    if (clean.endsWith('y')) {
      const stem = escapeRegExpStr(clean.slice(0, -1));
      return `(?:${stem}(?:y|ies|ied|ying|ier|iest|ily)|${esc}\\w*)`;
    }
    if (clean.endsWith('e')) {
      const stem = escapeRegExpStr(clean.slice(0, -1));
      return `(?:${stem}(?:e|es|ed|ing|er|est|ation|ations|ative|able|ably|ity|ities)|${esc}\\w*)`;
    }
    return `${esc}\\w*`;
  }

  function buildKonkoorWordRegexes(word) {
    const tokens = String(word || '').trim().split(/[\s-]+/).filter(Boolean);
    if (!tokens.length) return [];
    const patParts = tokens.map(konkoorTokenToPattern).filter(Boolean);
    if (!patParts.length) return [];
    const pat = patParts.join('[\\s-]+');
    const list = [new RegExp(`\\b(${pat})\\b`, 'gi')];
    if (patParts.length >= 2) {
      const sepPat = `${patParts[0]}(?:\\s+\\w+){0,2}\\s+${patParts.slice(1).join('[\\s-]+')}`;
      list.push(new RegExp(`\\b(${sepPat})\\b`, 'gi'));
    }
    if (tokens.length === 1 && tokens[0].length >= 5) {
      const stem = escapeRegExpStr(tokens[0].toLowerCase().replace(/e$/, ''));
      list.push(new RegExp(`\\b([a-zA-Z]*${stem}[a-zA-Z]*)\\b`, 'gi'));
    }
    return list;
  }

  function stripKonkoorRawText(raw) {
    return String(raw || '')
      .replace(/\{\{(\d+)\}\}/g, '($1) _____')
      .replace(/<\/?[a-z][^>]*>/gi, '')
      .replace(/[ \t]+/g, ' ')
      .trim();
  }

  function matchesAnyKonkoorRegex(text, regexes) {
    const clean = stripKonkoorRawText(text);
    if (!clean) return false;
    for (const re of regexes) {
      re.lastIndex = 0;
      if (re.test(clean)) return true;
    }
    return false;
  }

  function highlightKonkoorText(rawText, regexes) {
    const clean = stripKonkoorRawText(rawText);
    if (!clean) return '';
    let activeRe = null;
    for (const re of (regexes || [])) {
      re.lastIndex = 0;
      if (re.test(clean)) {
        activeRe = new RegExp(re.source, 'gi');
        break;
      }
    }
    if (!activeRe) return escapeHtml(clean);

    let out = '';
    let lastIdx = 0;
    let m;
    while ((m = activeRe.exec(clean)) !== null) {
      out += escapeHtml(clean.slice(lastIdx, m.index));
      out += `<mark class="konkoor-word-hl">${escapeHtml(m[0])}</mark>`;
      lastIdx = m.index + m[0].length;
      if (m[0].length === 0) activeRe.lastIndex++;
    }
    out += escapeHtml(clean.slice(lastIdx));
    return out;
  }

  function extractPassageSentenceContext(sec, predicateFn) {
    if (!sec || !sec.passage) return null;
    const enParas = String(sec.passage).split(/\n\s*\n/).filter(Boolean);
    const faParas = String(sec.passageTranslationFa || '').split(/\n\s*\n/).filter(Boolean);
    for (let pIdx = 0; pIdx < enParas.length; pIdx++) {
      const rawPara = enParas[pIdx];
      const enSents = rawPara.match(/[^.!?]+[.!?]+["')\]}]*|[^.!?]+$/g) || [rawPara];
      for (let sIdx = 0; sIdx < enSents.length; sIdx++) {
        if (predicateFn(enSents[sIdx])) {
          let faSent = '';
          const faPara = faParas[pIdx] || '';
          if (faPara) {
            const faSents = faPara.match(/[^.؟!]+[.؟!]+["'»)\]}]*|[^.؟!]+$/g) || [faPara];
            const mappedIdx = Math.min(
              faSents.length - 1,
              Math.floor((sIdx / Math.max(1, enSents.length)) * faSents.length)
            );
            faSent = String(faSents[mappedIdx] || '').trim();
          }
          return {
            sentenceEn: stripKonkoorRawText(enSents[sIdx]),
            sentenceFa: faSent,
            paraNum: enParas.length > 1 ? (pIdx + 1) : null,
          };
        }
      }
    }
    return null;
  }

  function resolveKonkoorAppearance(item, ap) {
    const fallbackSnippet = escapeHtml(stripKonkoorRawText((ap && ap.snippet) || ''));
    if (!item || !ap) {
      return {
        locLabel: '📌 سوال کنکور',
        locCls: '',
        stemContextHtml: '',
        excerptHtml: fallbackSnippet,
        faHtml: '',
      };
    }

    const sec = findSection(ap.year, ap.sectionId);
    const q = sec && Array.isArray(sec.questions)
      ? sec.questions.find((x) => x.number === ap.qNum)
      : null;

    const regexes = buildKonkoorWordRegexes(item.word);
    if (!q) {
      return {
        locLabel: '📌 سوال کنکور',
        locCls: '',
        stemContextHtml: '',
        excerptHtml: highlightKonkoorText(ap.snippet || '', regexes),
        faHtml: '',
      };
    }

    // 1. Direct appearance in Question Stem
    if (matchesAnyKonkoorRegex(q.stem, regexes)) {
      const isMetaVocabStem = /paragraph\s*\d|line\s*\d|closest in meaning|underlined/i.test(q.stem || '');
      const passageCtx = isMetaVocabStem
        ? extractPassageSentenceContext(sec, (s) => matchesAnyKonkoorRegex(s, regexes))
        : null;
      const stemHighlighted = highlightKonkoorText(q.stem, regexes);
      return {
        locLabel: '📌 آمده در صورت سوال',
        locCls: '',
        stemContextHtml: passageCtx ? `<div class="ltr" style="font-size:0.77rem; color:var(--text-secondary); line-height:1.5; margin-top:4px;">${stemHighlighted}</div>` : '',
        excerptHtml: passageCtx ? highlightKonkoorText(passageCtx.sentenceEn, regexes) : stemHighlighted,
        faHtml: passageCtx && passageCtx.sentenceFa
          ? `🇮🇷 <strong>ترجمهٔ جملهٔ متن:</strong> ${escapeHtml(passageCtx.sentenceFa)}`
          : (q.questionTranslationFa ? `🇮🇷 <strong>ترجمهٔ صورت سوال:</strong> ${escapeHtml(q.questionTranslationFa)}` : ''),
      };
    }

    // 2. Direct appearance in Options (or split collocation across blank + option)
    const options = Array.isArray(q.options) ? q.options : [];
    let matchedOptIdx = -1;
    let optRegexes = regexes;
    let stemHighlightRegexes = [];

    const directOptIndices = options
      .map((opt, idx) => (matchesAnyKonkoorRegex(opt, regexes) ? idx : -1))
      .filter((idx) => idx >= 0);

    if (directOptIndices.length > 0) {
      const ansIdx = (q.answer || 0) - 1;
      matchedOptIdx = directOptIndices.includes(ansIdx) ? ansIdx : directOptIndices[0];
    } else {
      const tokens = String(item.word || '').trim().split(/\s+/).filter(Boolean);
      if (tokens.length >= 2) {
        const rFirst = buildKonkoorWordRegexes(tokens[0]);
        const rRest = buildKonkoorWordRegexes(tokens.slice(1).join(' '));
        const ansIdx = (q.answer || 0) - 1;
        const hitsRest = options.map((o, idx) => (matchesAnyKonkoorRegex(o, rRest) ? idx : -1)).filter((i) => i >= 0);
        const hitsFirst = options.map((o, idx) => (matchesAnyKonkoorRegex(o, rFirst) ? idx : -1)).filter((i) => i >= 0);
        if ((matchesAnyKonkoorRegex(q.stem, rFirst) || (sec && matchesAnyKonkoorRegex(sec.passage, rFirst))) && hitsRest.length > 0) {
          matchedOptIdx = hitsRest.includes(ansIdx) ? ansIdx : hitsRest[0];
          optRegexes = rRest;
          stemHighlightRegexes = rFirst;
        } else if ((matchesAnyKonkoorRegex(q.stem, rRest) || (sec && matchesAnyKonkoorRegex(sec.passage, rRest))) && hitsFirst.length > 0) {
          matchedOptIdx = hitsFirst.includes(ansIdx) ? ansIdx : hitsFirst[0];
          optRegexes = rFirst;
          stemHighlightRegexes = rRest;
        }
      }
    }

    if (matchedOptIdx >= 0) {
      const optNum = matchedOptIdx + 1;
      const isCorrectOpt = q.answer === optNum;
      const locLabel = isCorrectOpt
        ? `🎯 آمده در گزینهٔ ${toFa(optNum)} (پاسخ صحیح)`
        : `🔹 آمده در گزینهٔ ${toFa(optNum)} سوال`;
      const locCls = isCorrectOpt ? 'is-correct-opt' : '';

      let stemDisplayHtml = '';
      if (sec && sec.type === 'cloze') {
        const blankRe = new RegExp(`\\{\\{${q.number}\\}\\}`);
        const clozeCtx = extractPassageSentenceContext(sec, (s) => blankRe.test(s));
        if (clozeCtx) {
          stemDisplayHtml = highlightKonkoorText(clozeCtx.sentenceEn, stemHighlightRegexes);
        }
      }
      if (!stemDisplayHtml && q.stem) {
        stemDisplayHtml = highlightKonkoorText(q.stem, stemHighlightRegexes);
      }

      const optHighlighted = highlightKonkoorText(options[matchedOptIdx], optRegexes);
      const optFa = Array.isArray(q.optionsTranslationFa) && q.optionsTranslationFa[matchedOptIdx]
        ? String(q.optionsTranslationFa[matchedOptIdx]).trim()
        : '';
      const qFa = q.questionTranslationFa && !/گزینه مناسب برای جای خالی|blank/i.test(q.questionTranslationFa)
        ? String(q.questionTranslationFa).trim()
        : '';

      let faHtml = '';
      if (optFa && options[matchedOptIdx].trim().split(/\s+/).length <= 3 && qFa) {
        faHtml = `🇮🇷 <strong>ترجمهٔ سوال:</strong> ${escapeHtml(qFa)} · <strong>معنی گزینهٔ ${toFa(optNum)}:</strong> ${escapeHtml(optFa)}`;
      } else if (optFa) {
        faHtml = `🇮🇷 <strong>ترجمهٔ گزینهٔ ${toFa(optNum)}:</strong> ${escapeHtml(optFa)}`;
      } else if (qFa) {
        faHtml = `🇮🇷 <strong>ترجمهٔ سوال:</strong> ${escapeHtml(qFa)}`;
      }

      return {
        locLabel,
        locCls,
        stemContextHtml: stemDisplayHtml
          ? `<div class="ltr" style="font-size:0.78rem; color:var(--text-secondary); line-height:1.5; margin-top:5px;">${stemDisplayHtml}</div>`
          : '',
        excerptHtml: `<span style="font-weight:800; color:var(--text-secondary); margin-inline-end:6px;">${optNum})</span>${optHighlighted}`,
        faHtml,
      };
    }

    // 3. Appearance inside the Reading / Cloze Passage
    const passageHit = extractPassageSentenceContext(sec, (s) => matchesAnyKonkoorRegex(s, regexes));
    if (passageHit) {
      return {
        locLabel: passageHit.paraNum
          ? `📖 آمده در متن پسیج (پاراگراف ${toFa(passageHit.paraNum)})`
          : '📖 آمده در متن پسیج',
        locCls: '',
        stemContextHtml: '',
        excerptHtml: highlightKonkoorText(passageHit.sentenceEn, regexes),
        faHtml: passageHit.sentenceFa
          ? `🇮🇷 <strong>ترجمهٔ جملهٔ متن:</strong> ${escapeHtml(passageHit.sentenceFa)}`
          : '',
      };
    }

    return {
      locLabel: '📌 سوال کنکور',
      locCls: '',
      stemContextHtml: '',
      excerptHtml: highlightKonkoorText(ap.snippet || q.stem || '', regexes),
      faHtml: q.questionTranslationFa ? `🇮🇷 <strong>ترجمهٔ سوال:</strong> ${escapeHtml(q.questionTranslationFa)}` : '',
    };
  }

  function cleanGeSectionLabel(rawLabel) {
    if (!rawLabel) return '';
    return String(rawLabel)
      .replace(/^دانلود\s+سوالات\s+(?:و\s+پاسخنامه\s+)?زبان\s+عمومی(?:\s+کنکور)?\s*(?:کارشناسی\s+)?ارشد(?:\s+سال)?\s*\d*\s*[-–—]?\s*/i, '')
      .trim();
  }

  function renderKonkoorAppearanceCard(item, ap) {
    if (!ap) return '';
    const sec = findSection(ap.year, ap.sectionId);
    const isApGen = !sec || (ap.sectionId && (ap.sectionId.includes('vocab') || ap.sectionId.includes('cloze') || (ap.qNum && ap.qNum <= 15)));
    const domainBadge = isApGen
      ? `<span class="domain-tag tag-general" style="font-size:0.68rem; padding:2px 8px;">🌐 بخش زبان عمومی</span>`
      : `<span class="domain-tag tag-specialized" style="font-size:0.68rem; padding:2px 8px;">🧠 درک مطلب تخصصی</span>`;

    const ctx = resolveKonkoorAppearance(item, ap);
    const cleanLbl = !sec ? cleanGeSectionLabel(ap.sectionLabel) : '';
    const cardTitle = sec
      ? `کنکور ارشد علوم شناختی ${toFa(ap.year)}${ap.qNum ? ` (سوال ${toFa(ap.qNum)})` : ''}`
      : `زبان عمومی کنکور ارشد ${toFa(ap.year)}${cleanLbl ? ` · ${escapeHtml(cleanLbl)}` : ''}${ap.qNum ? ` (سوال ${toFa(ap.qNum)})` : ''}`;
    const actionEl = sec
      ? `<button type="button" class="cta-link" style="font-size:0.75rem;" data-modal-jump="${ap.year}::${ap.sectionId}::${ap.qNum || ''}">مشاهدهٔ کامل سوال ↗</button>`
      : `<span style="font-size:0.72rem; color:var(--text-tertiary);">منبع: دفترچهٔ عمومی سایر رشته‌ها</span>`;

    return `
      <div class="konkoor-context-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span style="font-size:0.77rem; font-weight:800; color:var(--apple-indigo);">${cardTitle}</span>
            ${domainBadge}
            <span class="konkoor-loc-badge ${ctx.locCls}">${escapeHtml(ctx.locLabel)}</span>
          </div>
          ${actionEl}
        </div>
        ${ctx.stemContextHtml}
        <div class="konkoor-excerpt-box ltr">${ctx.excerptHtml}</div>
        ${ctx.faHtml ? `<div class="konkoor-fa-line">${ctx.faHtml}</div>` : ''}
      </div>
    `;
  }

  // ==========================================================================
  // AI Image Regeneration Queue Client & Zero-Refresh Live Hot-Swap Engine
  // ==========================================================================
  const aiQueueState = {
    items: {},
    appliedVersions: {},
    freshDoneIds: new Set(),
    pollTimer: null,
    inFlightSync: false,
    needsServerReplay: true,
  };

  function formatVersionedAssetSrc(cleanBase, versionNum) {
    const ver = Number(versionNum) || 0;
    const apiBase = getApiBaseUrl();
    if (apiBase && cleanBase && !/^(?:https?:|data:|blob:)/i.test(cleanBase)) {
      return `${apiBase}/${cleanBase.replace(/^\/+/, '')}?v=${ver}`;
    }
    return `${cleanBase}?v=${ver}`;
  }

  const IMAGE_EDIT_NOTICE_TTL_MS = 14 * 24 * 60 * 60 * 1000;

  function getWordImageEditedAt(wordId) {
    if (!wordId) return 0;
    const staticMap = (typeof window !== 'undefined' && window.COGNITO_IMAGE_EDITS && typeof window.COGNITO_IMAGE_EDITS === 'object')
      ? window.COGNITO_IMAGE_EDITS
      : {};
    const serverMap = (authState && authState.serverImageEdits && typeof authState.serverImageEdits === 'object')
      ? authState.serverImageEdits
      : {};
    return Math.max(Number(staticMap[wordId]) || 0, Number(serverMap[wordId]) || 0);
  }

  function resolveLiveAiImageSrc(baseSrc, wordId) {
    if (!baseSrc || !wordId) return baseSrc;
    const editedAt = getWordImageEditedAt(wordId);
    const rec = aiQueueState.items[wordId];
    const aiVer = (
      rec &&
      rec.status === 'completed' &&
      Number(rec.imageVersion) > 0 &&
      aiQueueState.freshDoneIds.has(wordId)
    ) ? Number(rec.imageVersion) : 0;
    const bestVer = Math.max(editedAt, aiVer);
    if (bestVer > 0) {
      const cleanBase = String(baseSrc).split('?')[0];
      return `${cleanBase}?v=${bestVer}`;
    }
    return baseSrc;
  }

  function getAiTickUiModel(wordId, variant = 'card') {
    const rec = aiQueueState.items[wordId] || null;
    const st = rec ? rec.status : null;
    const isBusy = st === 'pending' || st === 'processing' || st === 'retry';
    const isDone = !isBusy && (aiQueueState.freshDoneIds.has(wordId) || st === 'completed');

    if (isBusy) {
      return {
        checked: true,
        stateCls: 'is-busy',
        boxHtml: '<span class="ai-tick-spinner" aria-hidden="true"></span>',
        label: variant === 'card'
          ? '⏳ در حال ساخت عکس هوشمند...'
          : '⏳ در صف ساخت عکس جدید با هوش مصنوعی (به‌روزرسانی زنده)...',
        title: 'برای لغو درخواست در صف کلیک کنید',
      };
    }
    if (isDone) {
      return {
        checked: false,
        stateCls: 'is-done',
        boxHtml: '✓',
        label: variant === 'card'
          ? '✨ عکس هوشمند ساخته شد (ساخت مجدد؟)'
          : '✅ عکس جدید با هوش مصنوعی ساخته شد · کلیک برای ساخت مجدد',
        title: 'ساخت مجدد عکس جدید با هوش مصنوعی',
      };
    }
    return {
      checked: false,
      stateCls: 'is-idle',
      boxHtml: '',
      label: variant === 'card'
        ? '✨ ساخت عکس هوش مصنوعی'
        : '✨ ساخت عکس جدید با هوش مصنوعی',
      title: 'تولید تصویر مرتبط جدید با هوش مصنوعی و نمایش زنده بدون رفرش',
    };
  }

  // ==========================================================================
  // Cloud API Resolver, Auth/Cloud Sync Engine, Admin Visibility & Image Report
  // ==========================================================================
  function getApiBaseUrl() {
    if (typeof window !== 'undefined' && window.COGNITO_RUNTIME_CONFIG && window.COGNITO_RUNTIME_CONFIG.apiBaseUrl) {
      return String(window.COGNITO_RUNTIME_CONFIG.apiBaseUrl).replace(/\/+$/, '');
    }
    if (typeof window !== 'undefined' && window.location && /^https?:$/i.test(window.location.protocol)) {
      return '';
    }
    return 'http://127.0.0.1:8420';
  }

  function buildApiUrl(routePath) {
    const base = getApiBaseUrl();
    if (base) return `${base}${routePath}`;
    return String(routePath || '').replace(/^\/+/, '');
  }

  function isLocalDevOrigin() {
    if (typeof window === 'undefined' || !window.location) return false;
    if (window.__COGNITO_FORCE_PUBLIC_MODE === true) return false;
    const h = window.location.hostname;
    return h === '127.0.0.1' || h === 'localhost';
  }

  function isAdminUser() {
    if (authState.user) return Boolean(authState.user.isAdmin);
    if (authState.serverPublicMode) return false;
    return isLocalDevOrigin();
  }

  function buildKeepaliveDeltaState() {
    const upAll = userState._updatedAtMap || {};
    const tbAll = userState._tombstones || {};
    const cutoff = Date.now() - 20 * 60 * 1000;
    const keys = new Set(authState.dirtyEntityKeys || []);
    if (keys.size === 0) {
      for (const [k, ts] of Object.entries(upAll)) {
        if (safeTimestampMs(ts) >= cutoff) keys.add(k);
      }
      for (const [k, ts] of Object.entries(tbAll)) {
        if (safeTimestampMs(ts) >= cutoff) keys.add(k);
      }
    }

    const delta = {
      theme: userState.theme,
      passageFontSize: userState.passageFontSize,
      passageFontMode: userState.passageFontMode,
      completedSections: {},
      inProgressAnswers: {},
      bookmarks: {},
      leitner: {},
      aiPendingMarks: {},
      completedTips: {},
      reportedImages: {},
      vocabYearQuiz: { completed: {}, sessions: {} },
      _updatedAtMap: {},
      _tombstones: {},
    };

    for (const nsKey of keys) {
      if (upAll[nsKey]) delta._updatedAtMap[nsKey] = upAll[nsKey];
      if (tbAll[nsKey]) delta._tombstones[nsKey] = tbAll[nsKey];

      if (nsKey.startsWith('leitner:')) {
        const wid = nsKey.slice(8);
        if (userState.leitner[wid]) delta.leitner[wid] = userState.leitner[wid];
      } else if (nsKey.startsWith('sec:')) {
        const sid = nsKey.slice(4);
        if (userState.completedSections[sid]) delta.completedSections[sid] = userState.completedSections[sid];
      } else if (nsKey.startsWith('inprog:')) {
        const rest = nsKey.slice(7);
        const sid = rest.split(':')[0];
        if (sid && userState.inProgressAnswers[sid]) delta.inProgressAnswers[sid] = userState.inProgressAnswers[sid];
      } else if (nsKey.startsWith('bm:')) {
        const k = nsKey.slice(3);
        if (userState.bookmarks[k]) delta.bookmarks[k] = true;
      } else if (nsKey.startsWith('tip:')) {
        const k = nsKey.slice(4);
        if (userState.completedTips[k]) delta.completedTips[k] = true;
      } else if (nsKey.startsWith('imgrep:')) {
        const k = nsKey.slice(7);
        if (userState.reportedImages[k]) delta.reportedImages[k] = userState.reportedImages[k];
      } else if (nsKey.startsWith('aimark:')) {
        const k = nsKey.slice(7);
        if (userState.aiPendingMarks[k]) delta.aiPendingMarks[k] = userState.aiPendingMarks[k];
      } else if (nsKey.startsWith('qcomp:')) {
        const yr = nsKey.slice(6);
        if (userState.vocabYearQuiz.completed[yr]) delta.vocabYearQuiz.completed[yr] = userState.vocabYearQuiz.completed[yr];
      } else if (nsKey.startsWith('qsess:')) {
        const yr = nsKey.slice(6);
        if (userState.vocabYearQuiz.sessions[yr]) delta.vocabYearQuiz.sessions[yr] = userState.vocabYearQuiz.sessions[yr];
      }
    }
    return delta;
  }

  let _toastTimer = null;
  function showCognitoToast(msg, durationMs = 2800) {
    if (typeof document === 'undefined' || !msg) return;
    let el = document.getElementById('cognitoLiveToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cognitoLiveToast';
      el.className = 'cognito-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.display = 'block';
    if (_toastTimer) clearTimeout(_toastTimer);
    _toastTimer = setTimeout(() => {
      if (el) el.style.display = 'none';
    }, durationMs);
  }

  function syncNavbarAuthButtonDom() {
    if (typeof document === 'undefined') return;
    const btn = document.getElementById('openAuthBtn');
    const dot = document.getElementById('navAuthDot');
    const fullLbl = document.getElementById('navAuthLabelFull');
    const shortLbl = document.getElementById('navAuthLabelShort');
    if (!btn) return;

    if (authState.user && authState.user.username) {
      btn.classList.add('is-logged-in');
      const uname = authState.user.username;
      const syncSuffix = authState.localVaultOnly
        ? ' (ذخیرهٔ دستگاه)'
        : authState.syncing
          ? ' (در حال ذخیره...)'
          : authState.dirty
            ? ' (در انتظار اتصال)'
            : ' ✓';
      if (fullLbl) fullLbl.textContent = `حساب: ${uname}${syncSuffix}`;
      if (shortLbl) shortLbl.textContent = uname;
      btn.title = authState.localVaultOnly
        ? `حساب کاربری ${uname} — ذخیرهٔ دائمی در حافظهٔ امن این دستگاه فعال است`
        : `حساب کاربری ${uname} — ذخیرهٔ ابری دائمی فعال است`;
      if (dot) {
        dot.style.display = 'inline-block';
        dot.classList.toggle('is-syncing', Boolean(authState.syncing || authState.dirty));
      }
    } else {
      btn.classList.remove('is-logged-in');
      if (fullLbl) fullLbl.textContent = 'ورود / ثبت‌نام برای ذخیرهٔ دائمی پیشرفت';
      if (shortLbl) shortLbl.textContent = 'ورود / ثبت‌نام';
      btn.title = 'ورود / ثبت‌نام برای ذخیرهٔ دائمی پیشرفت';
      if (dot) {
        dot.style.display = 'none';
        dot.classList.remove('is-syncing');
      }
    }
  }

  function scheduleCloudStatePush(delayMs = 220) {
    if (!authState.token || !authState.user || authState.localVaultOnly) return;
    syncNavbarAuthButtonDom();
    if (authState.pushTimer) clearTimeout(authState.pushTimer);
    authState.pushTimer = setTimeout(() => {
      authState.pushTimer = null;
      pushStateToCloudNow({ keepalive: false });
    }, delayMs);
  }

  async function pushStateToCloudNow(opts = {}) {
    if (!authState.token || !authState.user) return false;
    if (authState.localVaultOnly) {
      updateLocalAccountVaultState(authState.user.username, userState);
      persistPerUserSnapshot(authState.user.username, userState);
      return true;
    }
    const keepalive = Boolean(opts.keepalive);
    const url = buildApiUrl('/api/user/state');
    const seqBefore = authState.localMutationSeq;
    let payloadStr = JSON.stringify({
      token: authState.token,
      state: userState,
    });

    if (keepalive) {
      // WHATWG Fetch & sendBeacon enforce a strict 64 KiB cap across keepalive bodies;
      // when full userState exceeds 52 KB (~220+ Leitner words), send a compact per-entity delta!
      if (payloadStr.length >= 52000) {
        payloadStr = JSON.stringify({
          token: authState.token,
          state: buildKeepaliveDeltaState(),
        });
      }
      // Use CORS-safelisted text/plain body so tab-close / pagehide never blocks on preflight
      try {
        if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function' && payloadStr.length < 60000) {
          const blob = new Blob([payloadStr], { type: 'text/plain;charset=UTF-8' });
          if (navigator.sendBeacon(url, blob)) {
            return true;
          }
        }
      } catch (_) {}
      try {
        if (payloadStr.length < 62000) {
          fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
            body: payloadStr,
            keepalive: true,
          }).catch(() => {});
          return true;
        }
      } catch (_) {}
      return false;
    }

    if (typeof fetch !== 'function') return false;
    if (authState.syncing) {
      authState.pendingFollowUpPush = true;
      return false;
    }
    authState.syncing = true;
    authState.pendingFollowUpPush = false;
    const syncedKeysSnap = Array.from(authState.dirtyEntityKeys);
    syncNavbarAuthButtonDom();

    try {
      const resp = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=UTF-8',
          Accept: 'application/json',
        },
        body: payloadStr,
      });
      if (resp.status === 401) {
        if (authState.user && authState.user.username) {
          persistPerUserSnapshot(authState.user.username, userState);
        }
        authState.token = '';
        authState.user = null;
        authState.dirty = false;
        authState.syncError = 'نشست کاربری منقضی شده است.';
        persistAuthMeta();
        showCognitoToast('نشست کاربری منقضی شد؛ پیشرفت شما در مرورگر محفوظ است. برای همگام‌سازی مجدداً وارد شوید.');
        return false;
      }
      if (!resp.ok) {
        authState.syncError = `HTTP ${resp.status}`;
        authState.retryCount = (authState.retryCount || 0) + 1;
        const backoff = Math.min(30000, 1800 * Math.pow(2, Math.min(4, authState.retryCount - 1)));
        scheduleCloudStatePush(backoff);
        return false;
      }
      const data = await resp.json();
      if (data && data.ok && data.state) {
        authState.retryCount = 0;
        const beforeStr = JSON.stringify(userState);
        const nextMerged = authState.localMutationSeq === seqBefore
          ? sanitizeStateObject(data.state)
          : mergeUserStatesClient(data.state, userState);
        const afterStr = JSON.stringify(nextMerged);
        hydrateUserStateInPlace(nextMerged);
        saveState({ fromServerSync: true });
        applyTheme();

        if (authState.localMutationSeq === seqBefore) {
          syncedKeysSnap.forEach((k) => authState.dirtyEntityKeys.delete(k));
          authState.dirty = false;
          authState.lastSavedAt = Date.now();
          authState.syncError = '';
          persistAuthMeta();
        } else {
          // Another click arrived while POST was in flight -> schedule follow-up push
          authState.pendingFollowUpPush = true;
        }

        if (beforeStr !== afterStr && !view.leitnerStudying) {
          render();
        } else {
          syncTopNavDueBadges();
        }
        return true;
      }
      return false;
    } catch (_) {
      authState.syncError = 'offline';
      authState.retryCount = (authState.retryCount || 0) + 1;
      const backoff = Math.min(30000, 2000 * Math.pow(2, Math.min(4, authState.retryCount - 1)));
      scheduleCloudStatePush(backoff);
      return false;
    } finally {
      authState.syncing = false;
      syncNavbarAuthButtonDom();
      if (authState.pendingFollowUpPush && authState.dirty && authState.token && !authState.localVaultOnly) {
        authState.pendingFollowUpPush = false;
        scheduleCloudStatePush(240);
      }
    }
  }

  function hasMeaningfulProgress(st) {
    if (!st || typeof st !== 'object') return false;
    return (
      Object.keys(st.leitner || {}).length > 0 ||
      Object.keys(st.completedSections || {}).length > 0 ||
      Object.keys(st.inProgressAnswers || {}).length > 0 ||
      Object.keys(st.bookmarks || {}).length > 0 ||
      Object.keys(st.completedTips || {}).length > 0 ||
      Object.keys((st.vocabYearQuiz && st.vocabYearQuiz.completed) || {}).length > 0 ||
      Object.keys((st.vocabYearQuiz && st.vocabYearQuiz.sessions) || {}).length > 0
    );
  }

  async function bootstrapAuthAndCloudSync() {
    // 1. Recover from IndexedDB if localStorage was unexpectedly wiped
    try {
      const idbSnap = await idbGet('state_v2');
      if (idbSnap && typeof idbSnap === 'object') {
        const mergedLocal = mergeUserStatesClient(idbSnap, userState);
        if (JSON.stringify(mergedLocal) !== JSON.stringify(userState)) {
          hydrateUserStateInPlace(mergedLocal);
          saveState({ fromServerSync: true });
          applyTheme();
          if (!view.leitnerStudying) render();
        }
      }
    } catch (_) {}

    if (typeof fetch === 'function') {
      try {
        const hResp = await fetch(buildApiUrl('/api/health'), {
          method: 'GET',
          headers: { Accept: 'application/json' },
          cache: 'no-store',
        });
        if (hResp.ok) {
          const hData = await hResp.json();
          if (hData && typeof hData.publicMode === 'boolean') {
            const wasAdmin = isAdminUser();
            authState.serverPublicMode = hData.publicMode;
            if (wasAdmin !== isAdminUser() && !view.leitnerStudying) {
              render();
            }
          }
        }
      } catch (_) {}
    }

    if (!authState.token || typeof fetch !== 'function' || authState.localVaultOnly) {
      syncNavbarAuthButtonDom();
      return;
    }

    // 2. If local has unsynced offline mutations, push+merge immediately
    if (authState.dirty) {
      await pushStateToCloudNow({ keepalive: false });
      if (isAdminUser()) {
        syncAiQueueFromServer(true);
      }
      return;
    }

    try {
      const resp = await fetch(buildApiUrl('/api/auth/me'), {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${authState.token}`,
        },
        cache: 'no-store',
      });
      if (!resp.ok) return;
      const data = await resp.json();
      if (!data || !data.authenticated || !data.user) {
        // Token no longer valid on server -> preserve local userState untouched, clear stale token
        authState.token = '';
        authState.user = null;
        persistAuthMeta();
        syncNavbarAuthButtonDom();
        if (!view.leitnerStudying) render();
        return;
      }
      authState.user = { username: data.user.username, isAdmin: Boolean(data.user.isAdmin) };
      authState.stateOwner = data.user.username.toLowerCase();
      authState.lastSavedAt = Date.now();
      persistAuthMeta();

      if (data.state) {
        const merged = mergeUserStatesClient(userState, data.state);
        const changed = JSON.stringify(merged) !== JSON.stringify(userState);
        hydrateUserStateInPlace(merged);
        saveState({ fromServerSync: true });
        applyTheme();
        if (changed && !view.leitnerStudying) {
          render();
        }
      }
      syncNavbarAuthButtonDom();
      if (isAdminUser()) {
        syncAiQueueFromServer(true);
      }
    } catch (_) {
      syncNavbarAuthButtonDom();
    }
  }

  function getWordImageReportUiState(wordId) {
    const reportedAt = Number((userState.reportedImages && userState.reportedImages[wordId]) || 0);
    const editedAt = getWordImageEditedAt(wordId);
    const now = Date.now();
    if (reportedAt > 0 && editedAt > reportedAt) {
      if ((now - editedAt) < IMAGE_EDIT_NOTICE_TTL_MS) {
        return { mode: 'recently_edited', reportedAt, editedAt };
      }
      return { mode: 'idle', reportedAt, editedAt };
    }
    if (reportedAt > 0) {
      return { mode: 'reported', reportedAt, editedAt };
    }
    return { mode: 'idle', reportedAt: 0, editedAt };
  }

  function renderImgReportInnerHtml(wordId) {
    const wid = escapeHtml(wordId);
    const st = getWordImageReportUiState(wordId);
    if (st.mode === 'recently_edited') {
      return `
        <span class="img-edited-badge" data-img-edited-notice="${wid}">✨ به تازگی عکس ادیت شده</span>
        <button
          type="button"
          class="img-report-chip is-re-report"
          data-img-report="${wid}"
          aria-pressed="false"
          title="این عکس پس از گزارش قبلی شما ادیت شده است؛ در صورت نامرتبط بودن دوباره گزارش کنید"
        >
          <span class="img-report-icon" aria-hidden="true">⚑</span>
          <span class="img-report-label">گزارش دوبارهٔ عکس</span>
        </button>
      `;
    }
    const isReported = st.mode === 'reported';
    const label = isReported ? 'گزارش شد' : 'عکس نامرتبط؟';
    const icon = isReported ? '✓' : '⚑';
    const title = isReported
      ? 'گزارش شما ثبت شد (کلیک برای لغو گزارش)'
      : 'گزارش عدم ارتباط عکس با معنی واژه';
    return `
      <button
        type="button"
        class="img-report-chip${isReported ? ' is-reported' : ''}"
        data-img-report="${wid}"
        aria-pressed="${isReported ? 'true' : 'false'}"
        title="${escapeHtml(title)}"
      >
        <span class="img-report-icon" aria-hidden="true">${icon}</span>
        <span class="img-report-label">${label}</span>
      </button>
    `;
  }

  function renderImgReportChipHtml(wordId) {
    if (!wordId) return '';
    const wid = escapeHtml(wordId);
    return `<div class="img-report-wrap" data-img-report-wrap="${wid}">${renderImgReportInnerHtml(wordId)}</div>`;
  }

  function syncImgReportChipsInDom(wordId) {
    if (!wordId || typeof document === 'undefined') return;
    const safeSel = typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(wordId) : wordId;
    const innerHtml = renderImgReportInnerHtml(wordId);
    const wraps = document.querySelectorAll(`[data-img-report-wrap="${safeSel}"]`);
    if (wraps.length > 0) {
      wraps.forEach((wrap) => {
        wrap.innerHTML = innerHtml;
      });
      return;
    }
    const st = getWordImageReportUiState(wordId);
    const isReported = st.mode === 'reported';
    document.querySelectorAll(`[data-img-report="${safeSel}"]`).forEach((btn) => {
      btn.classList.toggle('is-reported', isReported);
      btn.classList.toggle('is-re-report', st.mode === 'recently_edited');
      btn.setAttribute('aria-pressed', isReported ? 'true' : 'false');
      const ic = btn.querySelector('.img-report-icon');
      const lb = btn.querySelector('.img-report-label');
      if (ic) ic.textContent = isReported ? '✓' : '⚑';
      if (lb) lb.textContent = st.mode === 'recently_edited' ? 'گزارش دوبارهٔ عکس' : (isReported ? 'گزارش شد' : 'عکس نامرتبط؟');
    });
  }

  async function toggleImageUnrelatedReport(wordId) {
    if (!wordId) return;
    if (!userState.reportedImages || typeof userState.reportedImages !== 'object') {
      userState.reportedImages = {};
    }
    const now = Date.now();
    const st = getWordImageReportUiState(wordId);
    const wasActivelyReported = st.mode === 'reported';
    const action = wasActivelyReported ? 'unreport' : 'report';

    if (wasActivelyReported) {
      delete userState.reportedImages[wordId];
      markEntityDeleted(`imgrep:${wordId}`, now);
      showCognitoToast('گزارش این تصویر لغو شد.');
    } else {
      userState.reportedImages[wordId] = now;
      markEntityUpdated(`imgrep:${wordId}`, now);
      showCognitoToast(
        st.mode === 'recently_edited'
          ? '✓ گزارش دوبارهٔ این تصویر ثبت شد — بررسی و اصلاح می‌شود!'
          : '✓ گزارش عدم ارتباط عکس ثبت شد — سپاس از دقت شما!'
      );
    }
    saveState();
    syncImgReportChipsInDom(wordId);

    if (typeof fetch !== 'function') return;
    try {
      await fetch(buildApiUrl('/api/image-reports'), {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8', Accept: 'application/json' },
        body: JSON.stringify({
          wordId,
          action,
          clientId: authState.clientId,
          token: authState.token || undefined,
        }),
      });
    } catch (_) {}
  }

  function renderAiImgTickHtml() {
    return '';
  }

  function syncAiTickButtonsInDom(wordId) {
    if (!wordId || typeof document === 'undefined') return;
    const safeSel = typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(wordId) : wordId;
    document.querySelectorAll(`[data-ai-img-tick="${safeSel}"]`).forEach((btn) => {
      const variant = btn.dataset.aiVariant || 'card';
      const m = getAiTickUiModel(wordId, variant);
      btn.setAttribute('aria-checked', m.checked ? 'true' : 'false');
      btn.title = m.title;
      btn.classList.remove('is-idle', 'is-busy', 'is-done');
      btn.classList.add(m.stateCls);
      const box = btn.querySelector('.ai-tick-box');
      const txt = btn.querySelector('.ai-tick-text');
      if (box) box.innerHTML = m.boxHtml;
      if (txt) txt.textContent = m.label;
    });
  }

  function hotSwapVocabMediaInDom(wordId, versionNum) {
    const item = findVocabItemById(wordId);
    const baseSrc = item ? String(item.imageUrl).split('?')[0] : `assets/vocab-images/${wordId}.jpg`;
    const nextSrc = formatVersionedAssetSrc(baseSrc, versionNum);

    const applyDomSwap = () => {
      const safeSel = typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(wordId) : wordId;
      document.querySelectorAll(`.square-glass-media[data-vocab-media="${safeSel}"]`).forEach((wrap) => {
        wrap.querySelectorAll('img.sgm-main-img, img.sgm-backdrop-img').forEach((img) => {
          if (img.getAttribute('src') !== nextSrc) {
            img.setAttribute('src', nextSrc);
          }
        });
        wrap.classList.add('is-loaded', 'ai-fresh-swap');
        setTimeout(() => wrap.classList.remove('ai-fresh-swap'), 700);
      });
      syncAiTickButtonsInDom(wordId);
    };

    if (typeof Image !== 'undefined') {
      const pre = new Image();
      pre.decoding = 'async';
      pre.onload = applyDomSwap;
      pre.onerror = applyDomSwap;
      pre.src = nextSrc;
    } else {
      applyDomSwap();
    }
  }

  function getAiQueueApiUrl() {
    return buildApiUrl('/api/ai-image-queue');
  }

  function hasActivePendingAiItems() {
    if (userState.aiPendingMarks && Object.keys(userState.aiPendingMarks).length > 0) {
      return true;
    }
    for (const rec of Object.values(aiQueueState.items || {})) {
      if (rec && (rec.status === 'pending' || rec.status === 'processing' || rec.status === 'retry')) {
        return true;
      }
    }
    return false;
  }

  function scheduleNextAiQueuePoll(delayMs = 1600) {
    if (aiQueueState.pollTimer) {
      clearTimeout(aiQueueState.pollTimer);
      aiQueueState.pollTimer = null;
    }
    if (!hasActivePendingAiItems()) return;
    aiQueueState.pollTimer = setTimeout(() => {
      aiQueueState.pollTimer = null;
      syncAiQueueFromServer();
    }, delayMs);
  }

  function ingestAiQueueSnapshot(itemsMap, isInitialBoot = false) {
    if (!itemsMap || typeof itemsMap !== 'object') return;
    const prevItems = aiQueueState.items || {};
    const mergedItems = Object.assign({}, itemsMap);
    const replayWids = [];
    let stateChanged = false;

    if (!userState.aiPendingMarks || typeof userState.aiPendingMarks !== 'object') {
      userState.aiPendingMarks = {};
    }

    const allowReplay = Boolean(aiQueueState.needsServerReplay) && isAdminUser();
    aiQueueState.needsServerReplay = false;

    for (const [wid, reqAt] of Object.entries(userState.aiPendingMarks)) {
      const sRec = mergedItems[wid];
      if (
        sRec &&
        sRec.status === 'completed' &&
        Number(sRec.imageVersion) > 0 &&
        (Number(sRec.completedAt) || Number(sRec.imageVersion) || 0) >= Number(reqAt) - 5000
      ) {
        delete userState.aiPendingMarks[wid];
        markEntityDeleted(`aimark:${wid}`);
        stateChanged = true;
      } else if (!sRec && allowReplay) {
        // Server restarted or was unreachable when admin ticked this card: preserve & replay once!
        mergedItems[wid] = {
          wordId: wid,
          status: 'pending',
          requestedAt: Number(reqAt) || Date.now(),
        };
        replayWids.push(wid);
      }
    }
    if (stateChanged) saveState();

    aiQueueState.items = mergedItems;

    for (const [wid, rec] of Object.entries(mergedItems)) {
      if (!rec) continue;
      const ver = Number(rec.imageVersion) || 0;
      const prevVer = Number(aiQueueState.appliedVersions[wid]) || 0;
      const wasBusyBefore = prevItems[wid] && ['pending', 'processing', 'retry'].includes(prevItems[wid].status);

      if (rec.status === 'completed' && ver > 0 && ver > prevVer) {
        aiQueueState.appliedVersions[wid] = ver;
        const isCrossOriginApi = Boolean(getApiBaseUrl());
        if (!isInitialBoot || wasBusyBefore) {
          aiQueueState.freshDoneIds.add(wid);
          hotSwapVocabMediaInDom(wid, ver);
        } else if (isCrossOriginApi) {
          hotSwapVocabMediaInDom(wid, ver);
        } else {
          syncAiTickButtonsInDom(wid);
        }
      } else {
        syncAiTickButtonsInDom(wid);
      }
    }
    // Sync any cancelled items that disappeared from mergedItems
    for (const oldWid of Object.keys(prevItems)) {
      if (!mergedItems[oldWid]) {
        syncAiTickButtonsInDom(oldWid);
      }
    }

    if (replayWids.length > 0 && typeof fetch === 'function') {
      const apiUrl = getAiQueueApiUrl();
      replayWids.forEach((wid) => {
        fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=UTF-8', Accept: 'application/json' },
          body: JSON.stringify({ wordId: wid, action: 'enqueue', token: authState.token || undefined }),
        }).catch(() => {});
      });
    }

    scheduleNextAiQueuePoll(1600);
  }

  async function syncAiQueueFromServer(isInitialBoot = false) {
    if (!isAdminUser() && !hasActivePendingAiItems()) return;
    if (aiQueueState.inFlightSync || typeof fetch !== 'function') return;
    aiQueueState.inFlightSync = true;
    try {
      const resp = await fetch(getAiQueueApiUrl(), {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.items) {
          ingestAiQueueSnapshot(data.items, isInitialBoot);
        }
      } else if (hasActivePendingAiItems()) {
        scheduleNextAiQueuePoll(2500);
      }
    } catch (_) {
      aiQueueState.needsServerReplay = true;
      if (isInitialBoot && userState.aiPendingMarks) {
        for (const [wid, reqAt] of Object.entries(userState.aiPendingMarks)) {
          aiQueueState.items[wid] = { wordId: wid, status: 'pending', requestedAt: reqAt };
          syncAiTickButtonsInDom(wid);
        }
      }
      if (hasActivePendingAiItems()) {
        scheduleNextAiQueuePoll(2500);
      }
    } finally {
      aiQueueState.inFlightSync = false;
    }
  }

  async function toggleAiImgTick(wordId) {
    if (!wordId || !isAdminUser()) return;
    const cur = aiQueueState.items[wordId];
    const isCancelable = cur && (cur.status === 'pending' || cur.status === 'processing' || cur.status === 'retry');

    const action = isCancelable ? 'cancel' : 'enqueue';
    aiQueueState.freshDoneIds.delete(wordId);

    if (!userState.aiPendingMarks || typeof userState.aiPendingMarks !== 'object') {
      userState.aiPendingMarks = {};
    }

    const now = Date.now();
    if (action === 'enqueue') {
      userState.aiPendingMarks[wordId] = now;
      markEntityUpdated(`aimark:${wordId}`, now);
      aiQueueState.items[wordId] = Object.assign({}, cur || {}, {
        wordId,
        status: 'pending',
        requestedAt: now,
      });
    } else {
      delete userState.aiPendingMarks[wordId];
      markEntityDeleted(`aimark:${wordId}`, now);
      delete aiQueueState.items[wordId];
    }
    saveState();
    syncAiTickButtonsInDom(wordId);

    if (typeof fetch !== 'function') return;
    try {
      const resp = await fetch(getAiQueueApiUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8', Accept: 'application/json' },
        body: JSON.stringify({
          wordId,
          action,
          token: authState.token || undefined,
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.items) {
          ingestAiQueueSnapshot(data.items, false);
        }
      } else {
        scheduleNextAiQueuePoll(2500);
      }
    } catch (_) {
      aiQueueState.needsServerReplay = true;
      scheduleNextAiQueuePoll(2500);
    }
  }

  function renderSquareGlassImage(src, alt, extraClass = '', eager = false, wordId = '') {
    const resolvedSrc = resolveLiveAiImageSrc(src, wordId);
    const safeSrc = escapeHtml(resolvedSrc);
    const safeAlt = escapeHtml(alt || '');
    const loadAttr = eager ? 'eager' : 'lazy';
    const prioAttr = eager ? ' fetchpriority="high"' : '';
    const loadedCls = eager ? 'is-loaded ' : '';
    const mediaAttr = wordId ? ` data-vocab-media="${escapeHtml(wordId)}"` : '';
    const reportChipHtml = wordId ? renderImgReportChipHtml(wordId) : '';
    return `
      <div class="square-glass-media ${loadedCls}${extraClass}"${mediaAttr}>
        <img class="sgm-backdrop-img" src="${safeSrc}" alt="" aria-hidden="true" loading="${loadAttr}" decoding="async" />
        <div class="sgm-frost-veil" aria-hidden="true"></div>
        <img class="sgm-main-img" src="${safeSrc}" alt="${safeAlt}" loading="${loadAttr}" decoding="async"${prioAttr} />
        ${reportChipHtml}
      </div>
    `;
  }

  function syncLoadedGlassMedia(rootEl) {
    if (!rootEl || typeof rootEl.querySelectorAll !== 'function') return;
    rootEl.querySelectorAll('.square-glass-media:not(.is-loaded) > img.sgm-main-img').forEach((img) => {
      if (img.complete) {
        const wrap = img.closest('.square-glass-media');
        if (wrap) wrap.classList.add('is-loaded');
      }
    });
  }

  function disconnectVocabObserver() {
    if (activeVocabObserver) {
      activeVocabObserver.disconnect();
      activeVocabObserver = null;
    }
  }

  function preloadImagesIdle(urls) {
    if (!Array.isArray(urls) || typeof Image === 'undefined') return;
    const queue = urls.filter((u) => u && !preloadedImageUrls.has(u));
    if (!queue.length) return;
    const runner = () => {
      queue.forEach((u) => {
        if (preloadedImageUrls.has(u)) return;
        preloadedImageUrls.add(u);
        const im = new Image();
        im.decoding = 'async';
        im.src = u;
      });
    };
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(runner, { timeout: 900 });
    } else {
      setTimeout(runner, 120);
    }
  }

  function renderWordExamplesHtml(item) {
    const examples = Array.isArray(item.examples) && item.examples.length ? item.examples : [];
    if (!examples.length) return '';
    const isMulti = examples.length > 1;
    return `
      <div class="examples-stack">
        <div style="font-size:0.78rem; font-weight:750; color:var(--text-secondary);">
          ${isMulti ? `📚 مثال‌های کاربردی به تفکیک معانی (${toFa(examples.length)} کاربرد):` : '📝 مثال کاربردی:'}
        </div>
        ${examples.map((ex) => `
          <div class="example-item">
            ${ex.senseFa ? `<span class="example-sense-tag">${escapeHtml(ex.senseFa)}</span>` : ''}
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
              <div class="example-en">${highlightTargetWord(ex.en, item.word)}</div>
              <button class="speak-btn" style="width:26px; height:26px; flex-shrink:0;" data-speak="${escapeHtml(ex.en)}" title="پخش صوتی جمله">🔊</button>
            </div>
            ${ex.fa ? `<div class="example-fa">${escapeHtml(ex.fa)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    `;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${toFa(String(m).padStart(2, '0'))}:${toFa(String(s).padStart(2, '0'))}`;
  }

  function formatTimeEn(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getSpoilerFreeSectionTitleEn(sec, exam) {
    if (!sec) return 'Exam Section';
    if (sec.type === 'vocab') return 'Vocabulary';
    if (sec.type === 'cloze') return 'Cloze Test';
    if (sec.type === 'full') return `Full Exam${exam ? ` (${exam.year})` : ''}`;
    const m = String(sec.id || '').match(/(?:passage-|p)(\d+)$/i);
    if (m) return `Reading Passage ${m[1]}`;
    return 'Reading Passage';
  }

  function speakWord(text, ev) {
    if (ev) ev.stopPropagation();
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = text.includes(' ') ? 0.94 : 0.90;
    window.speechSynthesis.speak(u);
  }

  function calcKonkoorStats(questions, answersMap) {
    let correct = 0, wrong = 0, blank = 0;
    for (const q of questions) {
      const chosen = answersMap[q.number];
      if (!chosen) blank++;
      else if (chosen === q.answer) correct++;
      else wrong++;
    }
    const total = questions.length || 1;
    const rawPct = Math.round((correct / total) * 1000) / 10;
    const konkoorPct = Math.round((((correct * 3 - wrong) / (total * 3)) * 100) * 10) / 10;
    return { correct, wrong, blank, total, rawPct, konkoorPct };
  }

  function getUnitTypeMeta(type) {
    if (type === 'vocabulary') return { label: 'بخش واژگان', cls: 'vocabulary', icon: '🔤' };
    if (type === 'cloze') return { label: 'کلوز تست', cls: 'cloze', icon: '🧩' };
    if (type === 'full') return { label: 'کل دفترچه زبان', cls: 'passage', icon: '🎓' };
    return { label: 'درک مطلب (Passage)', cls: 'passage', icon: '📖' };
  }

  function getSubTypeLabelFa(subType) {
    const map = {
      'vocabulary': 'واژگان مستقل',
      'cloze-grammar': 'کلوز تست (گرامر و ساختار)',
      'cloze-vocabulary': 'کلوز تست (واژگان و ربط)',
      'reading-vocab': 'واژگان در متن (هم‌معنی)',
      'reading-reference': 'مرجع ضمیر (Reference)',
      'reading-detail': 'جزئیات و تطبیق با متن',
      'reading-except': 'سوالات منفی / EXCEPT',
      'reading-main-idea': 'ایده اصلی و هدف متن',
      'reading-inference': 'استنباط، لحن و شگرد نویسنده',
      'reading-insertion': 'جایگذاری جمله در متن',
    };
    return map[subType] || 'درک مطلب';
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', userState.theme);
    document.documentElement.style.setProperty('--passage-font-size', `${userState.passageFontSize}px`);
    const sun = document.getElementById('themeIconSun');
    const moon = document.getElementById('themeIconMoon');
    if (sun && moon) {
      sun.style.display = userState.theme === 'dark' ? 'block' : 'none';
      moon.style.display = userState.theme === 'dark' ? 'none' : 'block';
    }
  }

  function stopTimer() {
    if (view.timerInterval) {
      clearInterval(view.timerInterval);
      view.timerInterval = null;
    }
  }

  function startSectionTimer(initialSec = 0) {
    stopTimer();
    view.activeTimerSec = initialSec;
    view.timerPaused = false;
    view.timerInterval = setInterval(() => {
      if (!view.timerPaused && !view.sectionSubmitted && view.activeSectionId) {
        view.activeTimerSec++;
        const el = document.getElementById('liveTimerText');
        if (el) el.textContent = formatTimeEn(view.activeTimerSec);
      }
    }, 1000);
  }

  function findExam(year) {
    return getExams().find((e) => Number(e.year) === Number(year)) || null;
  }

  function buildFullExamSection(exam) {
    const allQuestions = [];
    for (const s of exam.sections) {
      for (const q of s.questions) {
        allQuestions.push(Object.assign({}, q, {
          _parentSectionTitle: s.titleFa,
          _parentPassage: s.passage,
          _parentType: s.type,
        }));
      }
    }
    return {
      id: `${exam.year}-full`,
      type: 'full',
      partLabel: 'FULL EXAM',
      titleFa: `شبیه‌ساز کامل زبان کنکور ${exam.yearLabel}`,
      titleEn: `Full English Exam ${exam.year}`,
      topicFa: 'تمامی بخش‌های واژگان، کلوز تست و درک مطلب یکجا',
      questionRange: [1, exam.totalQuestions],
      passage: null,
      questions: allQuestions,
      _examSections: exam.sections,
    };
  }

  function findSection(year, sectionId) {
    const exam = findExam(year);
    if (!exam) return null;
    if (sectionId === `${exam.year}-full`) return buildFullExamSection(exam);
    return exam.sections.find((s) => s.id === sectionId) || null;
  }

  function getExamProgress(exam) {
    let completedUnits = 0, totalQuestionsDone = 0, totalCorrect = 0, totalWrong = 0;
    for (const sec of exam.sections) {
      const rec = userState.completedSections[sec.id];
      if (rec) {
        completedUnits++;
        totalQuestionsDone += sec.questions.length;
        totalCorrect += rec.correct;
        totalWrong += rec.wrong;
      }
    }
    const pctDone = exam.sections.length ? Math.round((completedUnits / exam.sections.length) * 100) : 0;
    const avgKonkoor = totalQuestionsDone
      ? Math.round((((totalCorrect * 3 - totalWrong) / (totalQuestionsDone * 3)) * 100) * 10) / 10
      : null;
    return { completedUnits, totalUnits: exam.sections.length, pctDone, avgKonkoor };
  }

  // ==========================================================================
  // Main Render Router
  // ==========================================================================
  function render() {
    indexAllData();
    const root = document.getElementById('appRoot');
    if (!root) return;

    // Sync Desktop & Mobile Tab Bars + Cloud Auth Pill
    document.querySelectorAll('.seg-btn, .mob-tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === view.tab);
    });
    syncNavbarAuthButtonDom();

    const navExamsBadge = document.getElementById('navExamsBadge');
    if (navExamsBadge) navExamsBadge.textContent = toFa(getExams().length);

    const dueCount = getVocab().filter((w) => isWordDueNow(w.id)).length;
    const navVocabBadge = document.getElementById('navVocabBadge');
    if (navVocabBadge) {
      navVocabBadge.textContent = dueCount > 0 ? `${toFa(dueCount)} مرور` : toFa(getVocab().length);
    }
    const navQuizBadge = document.getElementById('navQuizBadge');
    if (navQuizBadge) {
      const quizYears = getVocabYearsList();
      const checkedCount = quizYears.filter((yr) => {
        const c = userState.vocabYearQuiz && userState.vocabYearQuiz.completed && userState.vocabYearQuiz.completed[yr];
        return Boolean(c && c.checked);
      }).length;
      navQuizBadge.textContent = checkedCount > 0 ? `${toFa(checkedCount)}/${toFa(quizYears.length)} ✓` : `${toFa(quizYears.length)} سال`;
    }
    const mobDot = document.getElementById('mobDueDot');
    if (mobDot) mobDot.style.display = dueCount > 0 ? 'block' : 'none';

    if (view.tab !== 'exams' || !view.activeSectionId) {
      stopTimer();
    }
    const inExamFocus = Boolean(view.tab === 'exams' && view.activeSectionId && view.selectedYear);
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('exam-focus-mode', inExamFocus);
    }
    disconnectVocabObserver();

    if (view.tab === 'exams') {
      if (view.activeSectionId && view.selectedYear && findSection(view.selectedYear, view.activeSectionId)) {
        root.innerHTML = renderSectionWorkspace();
        bindSectionWorkspaceEvents();
      } else if (view.selectedYear && findExam(view.selectedYear)) {
        root.innerHTML = renderInsideExamView();
        bindInsideExamEvents();
      } else {
        root.innerHTML = renderExamsHub();
        bindExamsHubEvents();
      }
    } else if (view.tab === 'vocab') {
      root.innerHTML = renderVocabHub();
      bindVocabEvents();
    } else if (view.tab === 'quiz') {
      root.innerHTML = renderQuizTabHub();
      bindVocabEvents();
    } else if (view.tab === 'tips') {
      root.innerHTML = renderTipsWorkspace();
      bindTipsWorkspaceEvents();
    }

    // Keep distraction-free floating-dock study modes clear at bottom; show Contact Us footer everywhere else
    const contactFooter = document.getElementById('contactUsSection');
    if (contactFooter) {
      const hideFooter = (view.tab === 'vocab' && view.vocabMode === 'leitner' && view.leitnerStudying)
        || (view.tab === 'quiz' && Boolean(view.quizYear));
      contactFooter.style.display = hideFooter ? 'none' : '';
    }

    // Sync Modals
    if (view.modalType === 'word' && view.modalPayload) {
      renderWordDetailModalDom(view.modalPayload);
    } else if (view.modalType === 'concept' && view.modalPayload) {
      renderConceptModalDom(view.modalPayload);
    } else if (view.modalType === 'spotlight') {
      renderSpotlightModalDom();
    } else if (view.modalType === 'auth') {
      renderAuthModalDom();
    } else if (view.modalType === 'contact') {
      renderContactModalDom();
    } else {
      const mr = document.getElementById('modalRoot');
      if (mr) mr.innerHTML = '';
    }
    syncLoadedGlassMedia(document);
  }

  // ==========================================================================
  // 1. EXAMS HUB & WORKSPACE
  // ==========================================================================
  function renderExamsHub() {
    const exams = getExams();
    const totalQs = exams.reduce((s, e) => s + (e.totalQuestions || 0), 0);
    const totalPassages = exams.reduce((s, e) => s + e.sections.filter((x) => x.type === 'passage').length, 0);
    const totalClozes = exams.reduce((s, e) => s + e.sections.filter((x) => x.type === 'cloze').length, 0);

    const bodyHtml = view.examsSubMode === 'by-year'
      ? `<div class="exams-grid">${exams.map(renderExamYearCard).join('')}</div>`
      : renderAllUnitsCatalog(exams);

    return `
      <div class="view-fade">
        <section class="hero-banner">
          <div>
            <div class="hero-eyebrow">🎓 مجموعه علوم شناختی · کد ۱۲۱۹ · سازمان سنجش</div>
            <h1 class="hero-title">بانک جامع سوالات زبان کنکور ارشد علوم شناختی</h1>
            <p class="hero-desc">
              تمامی سوالات زبان عمومی و تخصصی کنکورهای کارشناسی ارشد علوم شناختی از سال <strong>۱۳۹۳ تا ۱۴۰۵</strong>.
              وارد هر سال شوید، یک <strong>پسیج</strong>، <strong>کلوز تست</strong> یا <strong>بخش واژگان</strong> را انتخاب کنید، پاسخ دهید و بلافاصله پاسخنامهٔ تشریحی، ترجمهٔ دقیق و نکات کنکوری آن را ببینید.
            </p>
          </div>
          <div class="hero-stats-row">
            <div class="mini-stat-card">
              <div class="mini-stat-value">${toFa(exams.length)}</div>
              <div class="mini-stat-label">دوره کنکور</div>
            </div>
            <div class="mini-stat-card">
              <div class="mini-stat-value">${toFa(totalQs)}</div>
              <div class="mini-stat-label">سوال رسمی</div>
            </div>
            <div class="mini-stat-card">
              <div class="mini-stat-value">${toFa(totalPassages + totalClozes)}</div>
              <div class="mini-stat-label">پسیج و کلوز</div>
            </div>
          </div>
        </section>

        <div class="toolbar-row">
          <div class="pill-tabs">
            <button class="pill-tab ${view.examsSubMode === 'by-year' ? 'active' : ''}" data-submode="by-year">
              📅 تفکیک بر اساس سال کنکور (۱۴۰۵ تا ۱۳۹۳)
            </button>
            <button class="pill-tab ${view.examsSubMode === 'all-units' ? 'active' : ''}" data-submode="all-units">
              📚 مرور یکجای همهٔ پسیج‌ها و کلوز تست‌ها
            </button>
          </div>
        </div>

        ${bodyHtml}
      </div>
    `;
  }

  function renderExamYearCard(exam) {
    const prog = getExamProgress(exam);
    const radius = 19;
    const circ = 2 * Math.PI * radius;
    const offset = circ - (prog.pctDone / 100) * circ;
    const strokeColor = prog.pctDone === 100 ? 'var(--apple-green)' : 'var(--apple-blue)';

    const chips = exam.sections.map((sec) => {
      const done = Boolean(userState.completedSections[sec.id]);
      const shortTitle = sec.type === 'vocabulary' ? 'واژگان' : sec.type === 'cloze' ? 'کلوز تست' : sec.titleFa.split(':')[0];
      return `<span class="sec-chip ${done ? 'done' : ''}">${done ? '✓ ' : ''}${escapeHtml(shortTitle)}</span>`;
    }).join('');

    return `
      <article class="exam-card" data-open-year="${exam.year}">
        <div class="exam-card-top">
          <div>
            <span class="exam-year-pill">کنکور سال ${exam.yearLabel}</span>
            <h2 class="exam-card-title">ارشد علوم شناختی ${exam.yearLabel}</h2>
            <div class="exam-card-meta">
              ${toFa(exam.totalQuestions)} سوال · ${toFa(exam.sections.length)} بخش مجزا · دفترچه <span class="ltr">${escapeHtml(exam.bookletCode || 'A')}</span>
            </div>
          </div>
          <div class="progress-ring-wrap">
            <svg width="48" height="48" viewBox="0 0 48 48">
              <circle cx="24" cy="24" r="${radius}" fill="none" stroke="var(--bg-tertiary)" stroke-width="4"/>
              <circle cx="24" cy="24" r="${radius}" fill="none" stroke="${strokeColor}" stroke-width="4"
                stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" stroke-linecap="round"/>
            </svg>
            <div class="progress-ring-text">${toFa(prog.pctDone)}٪</div>
          </div>
        </div>
        <div class="exam-section-chips">${chips}</div>
        <div class="exam-card-footer">
          <span style="color: var(--text-secondary);">
            ${prog.avgKonkoor !== null ? `میانگین درصد: <strong style="color:var(--apple-green)">${toFa(prog.avgKonkoor)}٪</strong>` : 'آمادهٔ شروع تمرین'}
          </span>
          <span class="cta-link">ورود به کنکور ←</span>
        </div>
      </article>
    `;
  }

  function renderAllUnitsCatalog(exams) {
    const units = [];
    for (const exam of exams) {
      for (const sec of exam.sections) {
        if (view.unitTypeFilter === 'all' || sec.type === view.unitTypeFilter) {
          units.push({ exam, sec });
        }
      }
    }
    return `
      <div style="margin-bottom: 18px;" class="pill-tabs">
        <button class="pill-tab ${view.unitTypeFilter === 'all' ? 'active' : ''}" data-unitfilter="all">همه (${toFa(exams.reduce((a, e) => a + e.sections.length, 0))})</button>
        <button class="pill-tab ${view.unitTypeFilter === 'passage' ? 'active' : ''}" data-unitfilter="passage">📖 فقط پسیج‌ها</button>
        <button class="pill-tab ${view.unitTypeFilter === 'cloze' ? 'active' : ''}" data-unitfilter="cloze">🧩 فقط کلوز تست‌ها</button>
        <button class="pill-tab ${view.unitTypeFilter === 'vocabulary' ? 'active' : ''}" data-unitfilter="vocabulary">🔤 فقط بخش‌های واژگان</button>
      </div>
      <div class="sections-list">
        ${units.map(({ exam, sec }) => renderSelectableUnitCard(exam, sec, true)).join('')}
      </div>
    `;
  }

  function bindExamsHubEvents() {
    document.querySelectorAll('[data-submode]').forEach((btn) => {
      btn.addEventListener('click', () => { view.examsSubMode = btn.dataset.submode; pushRoute(false); render(); });
    });
    document.querySelectorAll('[data-unitfilter]').forEach((btn) => {
      btn.addEventListener('click', () => { view.unitTypeFilter = btn.dataset.unitfilter; render(); });
    });
    document.querySelectorAll('[data-open-year]').forEach((card) => {
      card.addEventListener('click', () => {
        view.selectedYear = Number(card.dataset.openYear);
        view.activeSectionId = null;
        pushRoute(true);
        render();
      });
    });
    document.querySelectorAll('[data-open-unit]').forEach((card) => {
      card.addEventListener('click', () => {
        const [yr, secId] = card.dataset.openUnit.split('::');
        openSection(Number(yr), secId);
      });
    });
  }

  function renderInsideExamView() {
    const exam = findExam(view.selectedYear);
    if (!exam) return '';
    const prog = getExamProgress(exam);

    return `
      <div class="view-fade">
        <div class="breadcrumb-bar" style="flex-wrap:wrap;">
          <button class="back-btn" id="backToAllExamsBtn">→ بازگشت به کنکورها</button>
          <button class="apple-btn-secondary" id="startFullExamBtn">
            🎓 آزمون کل سال ${exam.yearLabel} (${toFa(exam.totalQuestions)} سوال)
          </button>
        </div>

        <section class="hero-banner">
          <div>
            <div class="hero-eyebrow">دفترچه کد <span class="ltr">${escapeHtml(exam.bookletCode || 'A')}</span> · رشته علوم شناختی (کد ۱۲۱۹)</div>
            <h1 class="hero-title">${escapeHtml(exam.title)}</h1>
            <p class="hero-desc">
              یکی از بخش‌های زیر (واژگان، کلوز تست یا هر یک از پسیج‌ها) را انتخاب کنید تا پس از پاسخ‌گویی، پاسخنامهٔ تشریحی، درصد کنکوری و تحلیل گزینه‌ها نمایش داده شود.
            </p>
          </div>
          <div class="hero-stats-row">
            <div class="mini-stat-card">
              <div class="mini-stat-value">${toFa(prog.completedUnits)}/${toFa(prog.totalUnits)}</div>
              <div class="mini-stat-label">بخش حل‌شده</div>
            </div>
            <div class="mini-stat-card">
              <div class="mini-stat-value">${prog.avgKonkoor !== null ? `${toFa(prog.avgKonkoor)}٪` : '—'}</div>
              <div class="mini-stat-label">درصد شما</div>
            </div>
            <div class="mini-stat-card">
              <div class="mini-stat-value">${toFa(exam.totalQuestions)}</div>
              <div class="mini-stat-label">کل سوالات</div>
            </div>
          </div>
        </section>

        <div class="sections-list">
          ${exam.sections.map((sec) => renderSelectableUnitCard(exam, sec, false)).join('')}
        </div>
      </div>
    `;
  }

  function renderSelectableUnitCard(exam, sec, showYearBadge) {
    const meta = getUnitTypeMeta(sec.type);
    const doneRec = userState.completedSections[sec.id];
    const inProg = userState.inProgressAnswers[sec.id];
    const inProgCount = inProg ? Object.keys(inProg).length : 0;

    const previewSource = sec.passage
      ? sec.passage.replace(/\{\{\d+\}\}/g, ' _____ ').replace(/<[^>]+>/g, '')
      : (sec.questions[0] ? sec.questions[0].stem : '');

    let statusBadge = `<span style="color:var(--text-tertiary); font-size:0.79rem;">شروع‌نشده</span>`;
    if (doneRec) {
      const color = doneRec.konkoorPct >= 60 ? 'var(--apple-green)' : doneRec.konkoorPct >= 30 ? 'var(--apple-orange)' : 'var(--apple-red)';
      statusBadge = `<span style="color:${color}; font-weight:750; font-size:0.8rem;">✓ ${toFa(doneRec.correct)} از ${toFa(sec.questions.length)} صحیح (${toFa(doneRec.konkoorPct)}٪)</span>`;
    } else if (inProgCount > 0) {
      statusBadge = `<span style="color:var(--apple-blue); font-weight:700; font-size:0.79rem;">در حال پاسخ (${toFa(inProgCount)}/${toFa(sec.questions.length)})</span>`;
    }

    return `
      <article class="unit-card" data-open-unit="${exam.year}::${sec.id}">
        <div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
            <span class="unit-type-tag ${meta.cls}">${meta.icon} ${meta.label}</span>
            <span style="font-size:0.76rem; color:var(--text-secondary); font-weight:600;">
              ${showYearBadge ? `کنکور ${exam.yearLabel} · ` : ''}سوالات ${toFa(sec.questionRange[0])} تا ${toFa(sec.questionRange[1])}
            </span>
          </div>
          <h3 class="unit-title">${escapeHtml(doneRec ? sec.titleFa : getSpoilerFreeSectionTitleEn(sec, exam))}</h3>
          ${doneRec && sec.topicFa ? `<div class="unit-topic">موضوع: ${escapeHtml(sec.topicFa)}</div>` : ''}
        </div>
        <div class="unit-preview-en">${escapeHtml(previewSource)}</div>
        <div class="exam-card-footer" style="margin-top:auto;">
          ${statusBadge}
          <span class="cta-link">${doneRec ? 'مرور / تمرین مجدد ←' : 'شروع پاسخ‌گویی ←'}</span>
        </div>
      </article>
    `;
  }

  function bindInsideExamEvents() {
    const backBtn = document.getElementById('backToAllExamsBtn');
    if (backBtn) backBtn.addEventListener('click', () => navigateSmartBack(() => { view.selectedYear = null; }));
    const fullBtn = document.getElementById('startFullExamBtn');
    if (fullBtn) fullBtn.addEventListener('click', () => openSection(view.selectedYear, `${view.selectedYear}-full`));
    document.querySelectorAll('[data-open-unit]').forEach((card) => {
      card.addEventListener('click', () => {
        const [yr, secId] = card.dataset.openUnit.split('::');
        openSection(Number(yr), secId);
      });
    });
  }

  function openSection(year, sectionId, focusQNum = null) {
    if (!findSection(year, sectionId)) return;
    view.tab = 'exams';
    view.selectedYear = year;
    view.activeSectionId = sectionId;
    view.showPassageFa = false;
    view.mobReaderMode = 'both';
    view.leitnerStudying = false;
    view.leitnerSession = null;
    view.modalType = null;
    view.modalPayload = null;
    const existingDone = userState.completedSections[sectionId];
    if (existingDone) {
      view.sectionSubmitted = true;
      view.activeTimerSec = existingDone.elapsedSec || 0;
      stopTimer();
    } else {
      view.sectionSubmitted = false;
      startSectionTimer(0);
    }
    pushRoute(true);
    render();
    const targetQ = Number(focusQNum);
    if (targetQ > 0) {
      requestAnimationFrame(() => {
        const qEl = document.getElementById(`qcard-${targetQ}`);
        if (qEl) {
          document.querySelectorAll('.q-card.active-focus').forEach((c) => c.classList.remove('active-focus'));
          qEl.classList.add('active-focus');
          qEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }
  }

  function getActiveAnswers(sectionId) {
    if (view.sectionSubmitted && userState.completedSections[sectionId]) {
      return userState.completedSections[sectionId].answers || {};
    }
    if (!userState.inProgressAnswers[sectionId]) {
      userState.inProgressAnswers[sectionId] = {};
    }
    return userState.inProgressAnswers[sectionId];
  }

  function renderSectionWorkspace() {
    const exam = findExam(view.selectedYear);
    const sec = findSection(view.selectedYear, view.activeSectionId);
    if (!exam || !sec) return '';

    const answers = getActiveAnswers(sec.id);
    const answeredCount = sec.questions.filter((q) => Boolean(answers[q.number])).length;
    const hasPassage = Boolean(sec.passage);

    const idxInExam = exam.sections.findIndex((s) => s.id === sec.id);
    const nextSec = idxInExam >= 0 && idxInExam + 1 < exam.sections.length ? exam.sections[idxInExam + 1] : null;

    let resultBannerHtml = '';
    if (view.sectionSubmitted) {
      const stats = calcKonkoorStats(sec.questions, answers);
      const pctColor = stats.konkoorPct >= 60 ? 'var(--apple-green)' : stats.konkoorPct >= 30 ? 'var(--apple-orange)' : 'var(--apple-red)';
      resultBannerHtml = `
        <section class="result-summary-card">
          <div>
            <div class="hero-eyebrow" style="margin-bottom:6px;">✨ نتیجه و تحلیل تشریحی این بخش</div>
            <h2 style="font-size:1.25rem; font-weight:800;">${escapeHtml(sec.titleFa)} · کنکور ${exam.yearLabel}</h2>
          </div>
          <div class="result-metrics">
            <div class="metric-pill">
              <div class="val" style="color:${pctColor}">${toFa(stats.konkoorPct)}٪</div>
              <div class="lbl">درصد کنکوری</div>
            </div>
            <div class="metric-pill">
              <div class="val" style="color:var(--apple-green)">${toFa(stats.correct)}</div>
              <div class="lbl">صحیح</div>
            </div>
            <div class="metric-pill">
              <div class="val" style="color:var(--apple-red)">${toFa(stats.wrong)}</div>
              <div class="lbl">غلط</div>
            </div>
            <div class="metric-pill">
              <div class="val" style="color:var(--text-secondary)">${toFa(stats.blank)}</div>
              <div class="lbl">سفید</div>
            </div>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="apple-btn-secondary" id="retrySectionBtn">🔄 تلاش مجدد</button>
            ${nextSec ? `<button class="apple-btn-primary" id="goNextSectionBtn" data-next="${nextSec.id}">بخش بعدی ←</button>` : ''}
          </div>
        </section>
      `;
    }

    const isSubmitted = Boolean(view.sectionSubmitted);
    const sectionTitleDisplay = isSubmitted
      ? escapeHtml(sec.titleFa)
      : `${escapeHtml(getSpoilerFreeSectionTitleEn(sec, exam))} · ${exam.year}`;

    const toolbarHtml = `
      <div class="workspace-bar${!isSubmitted ? ' ltr' : ''}">
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <button class="back-btn" id="backToExamUnitsBtn">${isSubmitted ? `→ خروج (کنکور ${exam.yearLabel})` : '← Exit'}</button>
          <div>
            <div style="font-size:0.88rem; font-weight:750;">${sectionTitleDisplay}</div>
            <div style="font-size:0.74rem; color:var(--text-secondary);">
              ${isSubmitted ? 'پاسخنامه تشریحی' : `Answered: ${answeredCount} / ${sec.questions.length}`}
            </div>
          </div>
        </div>

        <div class="workspace-controls">
          ${hasPassage ? `
            <div class="font-sizer">
              <button id="fontDecBtn">A-</button>
              <button id="fontIncBtn">A+</button>
              <button id="fontFamilyBtn" class="${userState.passageFontMode === 'serif' ? 'active' : ''}">Serif</button>
            </div>
          ` : ''}
          <div class="timer-pill">⏱ <span id="liveTimerText">${isSubmitted ? formatTime(view.activeTimerSec) : formatTimeEn(view.activeTimerSec)}</span></div>
          ${!isSubmitted ? `<button class="apple-btn-primary" id="finishSectionBtn">✓ Finish &amp; View Answers</button>` : ''}
        </div>
      </div>
    `;

    let mainContentHtml = '';
    if (hasPassage) {
      const splitModCls = view.mobReaderMode === 'passage'
        ? 'mob-only-passage'
        : view.mobReaderMode === 'questions'
          ? 'mob-only-questions'
          : '';
      mainContentHtml = `
        <div class="mobile-reader-switcher">
          <div class="segmented-nav">
            <button class="seg-btn ${view.mobReaderMode === 'both' ? 'active' : ''}" data-mobreader="both">${isSubmitted ? 'متن + سوالات' : 'Passage + Questions'}</button>
            <button class="seg-btn ${view.mobReaderMode === 'passage' ? 'active' : ''}" data-mobreader="passage">${isSubmitted ? '📖 فقط متن' : '📖 Passage'}</button>
            <button class="seg-btn ${view.mobReaderMode === 'questions' ? 'active' : ''}" data-mobreader="questions">${isSubmitted ? `📝 فقط سوالات (${toFa(answeredCount)}/${toFa(sec.questions.length)})` : `📝 Questions (${answeredCount}/${sec.questions.length})`}</button>
          </div>
        </div>
        <div class="exam-split ${splitModCls}">
          ${renderPassagePane(sec, answers)}
          <div class="questions-pane">
            ${sec.questions.map((q) => renderQuestionCard(exam, sec, q, answers)).join('')}
            ${!isSubmitted ? `
              <button class="apple-btn-primary" id="finishSectionBottomBtn" style="justify-content:center; padding:14px 24px; font-size:0.95rem;">
                ✓ Finish &amp; View Answers
              </button>
            ` : ''}
          </div>
        </div>
      `;
    } else if (sec.type === 'full' && sec._examSections) {
      mainContentHtml = `
        <div class="exam-single-col">
          ${sec._examSections.map((subSec) => `
            <div style="margin-bottom: 30px;">
              <div class="${!isSubmitted ? 'ltr' : ''}" style="margin-bottom:12px; font-weight:800; font-size:1.05rem; color:var(--apple-blue);">${escapeHtml(isSubmitted ? subSec.titleFa : getSpoilerFreeSectionTitleEn(subSec, exam))}</div>
              ${subSec.passage ? `<div class="passage-pane" style="position:static; max-height:none; margin-bottom:16px;">${renderPassageBodyInner(subSec, answers)}</div>` : ''}
              <div class="questions-pane">${subSec.questions.map((q) => renderQuestionCard(exam, sec, q, answers)).join('')}</div>
            </div>
          `).join('')}
          ${!isSubmitted ? `<button class="apple-btn-primary" id="finishSectionBottomBtn" style="width:100%; justify-content:center; padding:14px 24px;">✓ Finish &amp; View Answers</button>` : ''}
        </div>
      `;
    } else {
      mainContentHtml = `
        <div class="exam-single-col">
          <div class="questions-pane">
            ${sec.questions.map((q) => renderQuestionCard(exam, sec, q, answers)).join('')}
            ${!isSubmitted ? `<button class="apple-btn-primary" id="finishSectionBottomBtn" style="justify-content:center; padding:14px 24px;">✓ Finish &amp; View Answers</button>` : ''}
          </div>
        </div>
      `;
    }

    return `<div class="view-fade">${toolbarHtml}${resultBannerHtml}${mainContentHtml}</div>`;
  }

  function renderPassageBodyInner(sec, answers) {
    const paragraphs = String(sec.passage || '').split(/\n\s*\n/).filter(Boolean);
    const qMap = new Map(sec.questions.map((q) => [q.number, q]));

    const renderedParas = paragraphs.map((p, idx) => {
      let html = formatRichEnglish(p.trim());
      html = html.replace(/\{\{(\d+)\}\}/g, (_, numStr) => {
        const qNum = Number(numStr);
        const q = qMap.get(qNum);
        const chosenIdx = answers[qNum];
        const chosenText = (q && chosenIdx) ? escapeHtml(q.options[chosenIdx - 1]) : '............';

        if (!view.sectionSubmitted) {
          const cls = chosenIdx ? 'cloze-blank filled' : 'cloze-blank';
          return `<span class="${cls}" data-jump-q="${qNum}">(${qNum}) ${chosenText}</span>`;
        } else {
          const correctText = q ? escapeHtml(q.options[q.answer - 1]) : '';
          if (chosenIdx === (q && q.answer)) return `<span class="cloze-blank correct" data-jump-q="${qNum}">✓ (${qNum}) ${correctText}</span>`;
          if (chosenIdx) return `<span class="cloze-blank wrong" data-jump-q="${qNum}">✗ (${qNum}) ${chosenText} → ${correctText}</span>`;
          return `<span class="cloze-blank wrong" data-jump-q="${qNum}">(${qNum}) [کلید: ${correctText}]</span>`;
        }
      });

      return `<div class="passage-para">${paragraphs.length > 1 ? `<span class="para-num">¶${idx + 1}</span>` : ''}${html}</div>`;
    }).join('');

    const faParas = view.sectionSubmitted && view.showPassageFa && sec.passageTranslationFa
      ? `<div class="passage-fa-box">
          <div style="font-weight:750; color:var(--apple-blue); margin-bottom:8px; font-size:0.85rem;">ترجمهٔ روان فارسی متن:</div>
          ${String(sec.passageTranslationFa).split(/\n\s*\n/).filter(Boolean).map((fp) => `<p class="passage-fa-para">${escapeHtml(fp.trim())}</p>`).join('')}
        </div>`
      : '';

    return `<div class="passage-body ${userState.passageFontMode === 'sans' ? 'sans-mode' : ''}">${renderedParas}</div>${faParas}`;
  }

  function renderPassagePane(sec, answers) {
    const isSubmitted = Boolean(view.sectionSubmitted);
    return `
      <aside class="passage-pane">
        <div class="passage-header${!isSubmitted ? ' ltr' : ''}">
          <div>
            <span style="font-size:0.8rem; font-weight:750; color:var(--apple-blue);">${
              isSubmitted
                ? (sec.type === 'cloze' ? 'متن کلوز تست' : 'متن درک مطلب (Passage)')
                : (sec.type === 'cloze' ? 'Cloze Passage' : 'Reading Passage')
            }</span>
            ${isSubmitted && sec.topicFa ? `<div style="font-size:0.78rem; color:var(--text-secondary);">${escapeHtml(sec.topicFa)}</div>` : ''}
          </div>
          ${isSubmitted && sec.passageTranslationFa ? `
            <button class="pill-tab ${view.showPassageFa ? 'active' : ''}" id="togglePassageFaBtn" style="padding:5px 12px; font-size:0.78rem;">
              ${view.showPassageFa ? 'بستن ترجمه' : '🇮🇷 ترجمه فارسی متن'}
            </button>
          ` : ''}
        </div>
        ${renderPassageBodyInner(sec, answers)}
      </aside>
    `;
  }

  function renderQuestionCard(exam, sec, q, answers) {
    const chosen = answers[q.number] || null;
    const isSubmitted = view.sectionSubmitted;
    const isCorrect = isSubmitted && chosen === q.answer;
    const isWrong = isSubmitted && chosen && chosen !== q.answer;
    const bmKey = `${exam.year}:${q.number}`;
    const isBookmarked = Boolean(userState.bookmarks[bmKey]);

    let stateCls = '', statusBadgeHtml = '';
    if (isSubmitted) {
      if (isCorrect) { stateCls = 'state-correct'; statusBadgeHtml = `<span style="color:var(--apple-green); font-size:0.78rem; font-weight:750;">✓ صحیح</span>`; }
      else if (isWrong) { stateCls = 'state-wrong'; statusBadgeHtml = `<span style="color:var(--apple-red); font-size:0.78rem; font-weight:750;">✗ کلید: ${toFa(q.answer)}</span>`; }
      else statusBadgeHtml = `<span style="color:var(--apple-orange); font-size:0.78rem; font-weight:750;">○ سفید · کلید: ${toFa(q.answer)}</span>`;
    }

    const optionsHtml = q.options.map((optText, i) => {
      const optNum = i + 1;
      let optCls = 'opt-btn';
      if (!isSubmitted && chosen === optNum) optCls += ' selected';
      else if (isSubmitted) {
        if (optNum === q.answer) optCls += ' review-correct';
        else if (chosen === optNum && chosen !== q.answer) optCls += ' review-wrong';
      }
      const faOpt = isSubmitted && Array.isArray(q.optionsTranslationFa) && q.optionsTranslationFa[i]
        ? `<span class="opt-fa-meaning">${escapeHtml(q.optionsTranslationFa[i])}</span>`
        : '';

      return `
        <button class="${optCls}" data-qnum="${q.number}" data-opt="${optNum}" ${isSubmitted ? 'disabled' : ''}>
          <span class="opt-left"><span class="opt-index">${optNum}</span><span>${formatRichEnglish(optText)}</span></span>
          ${faOpt}
        </button>
      `;
    }).join('');

    let explanationHtml = '';
    if (isSubmitted) {
      const wordChips = Array.isArray(q.importantWords) && q.importantWords.length
        ? `<div class="word-chips-row">
            <span style="font-size:0.76rem; color:var(--text-secondary); font-weight:650;">واژگان کلیدی:</span>
            ${q.importantWords.map((w) => `<button class="word-chip-btn" data-open-word="${escapeHtml(w)}">${escapeHtml(w)} ↗</button>`).join('')}
          </div>`
        : '';

      explanationHtml = `
        <div class="explanation-box">
          ${q.questionTranslationFa ? `<div class="q-fa-translation"><strong>ترجمهٔ صورت سوال:</strong> ${escapeHtml(q.questionTranslationFa)}</div>` : ''}
          <div class="exp-body">${formatExplanationFa(q.explanationFa)}</div>
          ${q.keyTipFa ? `<div class="key-tip-callout"><strong>💡 نکتهٔ کنکوری:</strong> ${formatExplanationFa(q.keyTipFa)}</div>` : ''}
          ${wordChips}
        </div>
      `;
    }

    return `
      <div class="q-card ${stateCls}" id="qcard-${q.number}">
        <div class="q-top-bar${!isSubmitted ? ' ltr' : ''}">
          <div class="q-num-badge"><span class="q-num-circle">${q.number}</span>${isSubmitted ? `<span>${getSubTypeLabelFa(q.subType)}</span>` : ''}</div>
          <div style="display:flex; align-items:center; gap:8px;">
            ${statusBadgeHtml}
            <button
              type="button"
              class="q-bookmark-btn${isBookmarked ? ' is-active' : ''}"
              data-bookmark="${escapeHtml(bmKey)}"
              aria-pressed="${isBookmarked ? 'true' : 'false'}"
              title="${isSubmitted ? (isBookmarked ? 'حذف نشان سوال' : 'نشان‌گذاری سوال برای مرور') : (isBookmarked ? 'Remove bookmark' : 'Bookmark question')}"
            >${isBookmarked ? '★' : '☆'}</button>
          </div>
        </div>
        <div class="q-stem">${formatRichEnglish(q.stem)}</div>
        <div class="options-list">${optionsHtml}</div>
        ${explanationHtml}
      </div>
    `;
  }

  function submitActiveSection() {
    const sec = findSection(view.selectedYear, view.activeSectionId);
    if (!sec) return;
    const answers = Object.assign({}, getActiveAnswers(sec.id));
    const stats = calcKonkoorStats(sec.questions, answers);
    const now = Date.now();
    const completedIso = new Date(now).toISOString();

    stopTimer();
    userState.completedSections[sec.id] = {
      answers,
      correct: stats.correct,
      wrong: stats.wrong,
      blank: stats.blank,
      rawPct: stats.rawPct,
      konkoorPct: stats.konkoorPct,
      elapsedSec: view.activeTimerSec,
      completedAt: completedIso,
    };
    markEntityUpdated(`sec:${sec.id}`, now);
    delete userState.inProgressAnswers[sec.id];
    markEntityDeleted(`inprog:${sec.id}`, now);

    // When solving the Full Exam (${year}-full), also populate each sub-section's progress so the year ring updates!
    if (sec.type === 'full' && Array.isArray(sec._examSections)) {
      for (const subSec of sec._examSections) {
        const subAns = {};
        for (const q of subSec.questions) {
          if (answers[q.number]) subAns[q.number] = answers[q.number];
        }
        const subStats = calcKonkoorStats(subSec.questions, subAns);
        userState.completedSections[subSec.id] = {
          answers: subAns,
          correct: subStats.correct,
          wrong: subStats.wrong,
          blank: subStats.blank,
          rawPct: subStats.rawPct,
          konkoorPct: subStats.konkoorPct,
          elapsedSec: Math.round(view.activeTimerSec / Math.max(1, sec._examSections.length)),
          completedAt: completedIso,
        };
        markEntityUpdated(`sec:${subSec.id}`, now);
        delete userState.inProgressAnswers[subSec.id];
        markEntityDeleted(`inprog:${subSec.id}`, now);
      }
    }

    saveState({ immediateCloud: true });

    view.sectionSubmitted = true;
    view.mobReaderMode = 'both';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
  }

  function bindSectionWorkspaceEvents() {
    const backBtn = document.getElementById('backToExamUnitsBtn');
    if (backBtn) backBtn.addEventListener('click', () => { stopTimer(); navigateSmartBack(() => { view.activeSectionId = null; }); });

    document.querySelectorAll('[data-mobreader]').forEach((btn) => {
      btn.addEventListener('click', () => { view.mobReaderMode = btn.dataset.mobreader; render(); });
    });

    const decBtn = document.getElementById('fontDecBtn');
    if (decBtn) decBtn.addEventListener('click', () => { userState.passageFontSize = Math.max(14, userState.passageFontSize - 1); markEntityUpdated('pref:passageFontSize'); applyTheme(); saveState(); });
    const incBtn = document.getElementById('fontIncBtn');
    if (incBtn) incBtn.addEventListener('click', () => { userState.passageFontSize = Math.min(23, userState.passageFontSize + 1); markEntityUpdated('pref:passageFontSize'); applyTheme(); saveState(); });
    const famBtn = document.getElementById('fontFamilyBtn');
    if (famBtn) famBtn.addEventListener('click', () => { userState.passageFontMode = userState.passageFontMode === 'serif' ? 'sans' : 'serif'; markEntityUpdated('pref:passageFontMode'); saveState(); render(); });

    const finishTop = document.getElementById('finishSectionBtn');
    const finishBottom = document.getElementById('finishSectionBottomBtn');
    [finishTop, finishBottom].forEach((b) => { if (b) b.addEventListener('click', submitActiveSection); });

    const retryBtn = document.getElementById('retrySectionBtn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        const now = Date.now();
        const resetOneSection = (sid) => {
          const oldInProg = userState.inProgressAnswers[sid] || {};
          const oldCompAns = (userState.completedSections[sid] && userState.completedSections[sid].answers) || {};
          for (const qk of new Set([...Object.keys(oldInProg), ...Object.keys(oldCompAns)])) {
            markEntityDeleted(`inprog:${sid}:${qk}`, now);
          }
          delete userState.completedSections[sid];
          markEntityDeleted(`sec:${sid}`, now);
          markEntityDeleted(`inprog:${sid}`, now + 1);
          userState.inProgressAnswers[sid] = {};
        };

        resetOneSection(view.activeSectionId);
        const curExam = findExam(view.selectedYear);
        if (curExam && view.activeSectionId === `${curExam.year}-full` && Array.isArray(curExam.sections)) {
          curExam.sections.forEach((sub) => resetOneSection(sub.id));
        }

        saveState();
        view.sectionSubmitted = false;
        view.showPassageFa = false;
        startSectionTimer(0);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      });
    }

    const nextBtn = document.getElementById('goNextSectionBtn');
    if (nextBtn) nextBtn.addEventListener('click', () => openSection(view.selectedYear, nextBtn.dataset.next));

    const toggleFaBtn = document.getElementById('togglePassageFaBtn');
    if (toggleFaBtn) toggleFaBtn.addEventListener('click', () => { view.showPassageFa = !view.showPassageFa; render(); });

    document.querySelectorAll('.opt-btn:not(:disabled)').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qNum = Number(btn.dataset.qnum);
        const opt = Number(btn.dataset.opt);
        const now = Date.now();
        const answers = getActiveAnswers(view.activeSectionId);
        if (answers[qNum] === opt) {
          delete answers[qNum];
          markEntityDeleted(`inprog:${view.activeSectionId}:${qNum}`, now);
        } else {
          answers[qNum] = opt;
          markEntityUpdated(`inprog:${view.activeSectionId}:${qNum}`, now);
        }
        markEntityUpdated(`inprog:${view.activeSectionId}`, now);
        saveState();
        render();
      });
    });

    document.querySelectorAll('[data-jump-q]').forEach((el) => {
      el.addEventListener('click', () => {
        if (view.mobReaderMode === 'passage') {
          view.mobReaderMode = 'both';
          render();
        }
        const target = document.getElementById(`qcard-${el.dataset.jumpQ}`);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          target.classList.add('active-focus');
          setTimeout(() => target.classList.remove('active-focus'), 1400);
        }
      });
    });

    document.querySelectorAll('[data-bookmark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.bookmark;
        const now = Date.now();
        if (userState.bookmarks[key]) {
          delete userState.bookmarks[key];
          markEntityDeleted(`bm:${key}`, now);
        } else {
          userState.bookmarks[key] = true;
          markEntityUpdated(`bm:${key}`, now);
        }
        saveState();
        render();
      });
    });
  }

  // ==========================================================================
  // 2. VOCABULARY & LEITNER HUB + INDEPENDENT 4-CHOICE YEAR QUIZ TAB
  // ==========================================================================
  function renderDomainBadgeHtml(item, selectedYearNum) {
    if (!item) return '';
    const yrStr = selectedYearNum ? String(selectedYearNum) : null;
    const yrDoms = (yrStr && item.domainsByYear && item.domainsByYear[yrStr]) || [];
    const corpusDoms = item.domains || [];
    const isBothInCorpus = corpusDoms.includes('general') && corpusDoms.includes('specialized');
    const isBothInYear = yrDoms.includes('general') && yrDoms.includes('specialized');

    if (isBothInCorpus || isBothInYear) {
      return `<span class="domain-tag tag-both" title="تکرار در هر دو بخش زبان عمومی و درک مطلب تخصصی علوم شناختی">🌐 عمومی · 🧠 تخصصی</span>`;
    } else if (corpusDoms.includes('general') || yrDoms.includes('general')) {
      return `<span class="domain-tag tag-general" title="مطرح‌شده در بخش زبان عمومی (تست واژگان و کلوزتست)">🌐 زبان عمومی</span>`;
    } else {
      return `<span class="domain-tag tag-specialized" title="مطرح‌شده در پسیج‌های درک مطلب تخصصی علوم شناختی">🧠 زبان تخصصی</span>`;
    }
  }

  function getVocabPoolForDomain(yrFilter, domFilter, searchQuery = '') {
    const all = getVocab();
    const q = String(searchQuery || '').trim().toLowerCase();

    return all.filter((item) => {
      if (yrFilter !== 'all') {
        const yrNum = Number(yrFilter);
        if (!item.years.includes(yrNum)) return false;

        if (domFilter !== 'all') {
          const yrDoms = (item.domainsByYear && item.domainsByYear[String(yrNum)]) || item.domains || [];
          const isBoth = (item.domains && item.domains.includes('general') && item.domains.includes('specialized'))
            || (yrDoms.includes('general') && yrDoms.includes('specialized'));
          if (!isBoth && !yrDoms.includes(domFilter)) return false;
        }
      } else if (domFilter !== 'all') {
        const doms = item.domains || [];
        const isBoth = doms.includes('general') && doms.includes('specialized');
        if (!isBoth && !doms.includes(domFilter)) return false;
      }

      if (q) {
        const hay = `${item.word} ${item.meaningFa} ${item.defEn} ${(item.synonyms || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getFilteredVocab() {
    if (view.vocabMode === 'browse') {
      return getVocabPoolForDomain(view.vocabYearFilter, view.vocabDomainFilter, view.vocabSearch);
    }
    const activeDom = view.leitnerStudying ? (view.leitnerStudyDomain || 'all') : 'all';
    return getVocabPoolForDomain(view.vocabYearFilter, activeDom, '');
  }

  function renderVocabHub() {
    const allVocab = getVocab();
    const filtered = getFilteredVocab();
    const yearAllPool = getVocabPoolForDomain(view.vocabYearFilter, 'all', '');
    const browseCountPool = view.vocabMode === 'browse'
      ? filtered
      : getVocabPoolForDomain(view.vocabYearFilter, view.vocabDomainFilter, view.vocabSearch);
    const now = Date.now();
    const dueCount = yearAllPool.filter((w) => isWordDueNow(w.id, now)).length;
    const years = getVocabYearsList();

    // If user is actively studying words in Leitner, render clutter-free study mode WITHOUT .view-fade
    // (ancestor CSS transforms break position:fixed on .leitner-floating-dock and cause snap/jump)
    if (view.vocabMode === 'leitner' && view.leitnerStudying) {
      return `
        <div id="leitnerStudyRoot">
          ${renderLeitnerStudyWorkspace(filtered)}
        </div>
      `;
    }

    const modeBody = view.vocabMode === 'browse'
      ? `<div id="vocabBrowseMount">${renderVocabBrowseSection(filtered)}</div>`
      : renderLeitnerOverview(yearAllPool);

    const totalInYear = yearAllPool.length;
    const genCountInYear = getVocabPoolForDomain(view.vocabYearFilter, 'general', '').length;
    const specCountInYear = getVocabPoolForDomain(view.vocabYearFilter, 'specialized', '').length;

    return `
      <div class="view-fade">
        <div class="vocab-top-bar">
          <div class="pill-tabs">
            <button type="button" class="pill-tab ${view.vocabMode === 'leitner' ? 'active' : ''}" data-vmode="leitner">
              📦 جعبه لایتنر ${dueCount > 0 ? `(${toFa(dueCount)})` : ''}
            </button>
            <button type="button" class="pill-tab ${view.vocabMode === 'browse' ? 'active' : ''}" data-vmode="browse">
              🖼️ مشاهدهٔ یکجای همهٔ کلمات (${toFa(browseCountPool.length)})
            </button>
          </div>

          ${view.vocabMode === 'browse' ? `
            <div class="search-input-wrap">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input type="text" id="vocabSearchInput" class="apple-input" placeholder="جستجوی سریع واژه..." value="${escapeHtml(view.vocabSearch)}" />
            </div>
          ` : ''}
        </div>

        <div class="vocab-year-strip" role="tablist" aria-label="فیلتر سال کنکور">
          <button type="button" class="vyear-pill ${view.vocabYearFilter === 'all' ? 'active' : ''}" data-vyear="all">
            همهٔ سال‌ها (${toFa(allVocab.length)})
          </button>
          ${years.map((y) => `<button type="button" class="vyear-pill ${Number(view.vocabYearFilter) === y ? 'active' : ''}" data-vyear="${y}">کنکور ${toFa(y)}</button>`).join('')}
        </div>

        ${view.vocabMode === 'browse' ? `
          <div class="vocab-domain-strip" role="tablist" aria-label="فیلتر نوع سوالات (عمومی یا تخصصی)">
            <button type="button" class="vdomain-pill ${view.vocabDomainFilter === 'all' ? 'active' : ''}" data-vdomain="all">
              📚 همهٔ سوالات (${toFa(totalInYear)})
            </button>
            <button type="button" class="vdomain-pill ${view.vocabDomainFilter === 'general' ? 'active' : ''}" data-vdomain="general">
              🌐 سوالات عمومی (${toFa(genCountInYear)})
            </button>
            <button type="button" class="vdomain-pill ${view.vocabDomainFilter === 'specialized' ? 'active' : ''}" data-vdomain="specialized">
              🧠 سوالات تخصصی (${toFa(specCountInYear)})
            </button>
          </div>
        ` : ''}

        ${modeBody}
      </div>
    `;
  }

  function renderVocabBrowseSection(filtered) {
    if (!filtered.length) {
      return `<div style="text-align:center; padding:60px 20px; color:var(--text-secondary);">واژه‌ای با این مشخصات یافت نشد.</div>`;
    }
    const visibleCount = Math.min(
      filtered.length,
      Math.max(VOCAB_BROWSE_BATCH_SIZE, view.vocabVisibleCount || VOCAB_BROWSE_BATCH_SIZE)
    );
    view.vocabVisibleCount = visibleCount;
    const cardsHtml = filtered
      .slice(0, visibleCount)
      .map((item, idx) => renderMinimalVocabCard(item, idx < 8, false))
      .join('');
    const sentinelHtml = visibleCount < filtered.length ? `
      <div id="vocabLoadSentinel" class="lazy-load-sentinel" role="status" aria-live="polite">
        <span class="lazy-spinner" aria-hidden="true"></span>
        <span id="vocabSentinelLabel">نمایش ${toFa(visibleCount)} از ${toFa(filtered.length)} واژه · اسکرول برای بارگذاری خودکار...</span>
      </div>
    ` : '';
    return `<div class="vocab-minimal-grid" id="vocabMinimalGrid">${cardsHtml}</div>${sentinelHtml}`;
  }

  function appendNextVocabBatch(filtered) {
    const grid = document.getElementById('vocabMinimalGrid');
    const sentinel = document.getElementById('vocabLoadSentinel');
    if (!grid || !sentinel) {
      disconnectVocabObserver();
      return false;
    }
    const start = view.vocabVisibleCount || VOCAB_BROWSE_BATCH_SIZE;
    if (start >= filtered.length) {
      sentinel.remove();
      disconnectVocabObserver();
      return false;
    }
    const end = Math.min(filtered.length, start + VOCAB_BROWSE_BATCH_SIZE);
    const nextHtml = filtered
      .slice(start, end)
      .map((item) => renderMinimalVocabCard(item, false, true))
      .join('');
    grid.insertAdjacentHTML('beforeend', nextHtml);
    view.vocabVisibleCount = end;
    syncLoadedGlassMedia(grid);

    if (end >= filtered.length) {
      sentinel.remove();
      disconnectVocabObserver();
      return false;
    }
    const lbl = document.getElementById('vocabSentinelLabel');
    if (lbl) {
      lbl.textContent = `نمایش ${toFa(end)} از ${toFa(filtered.length)} واژه · اسکرول برای بارگذاری خودکار...`;
    }
    return true;
  }

  function setupVocabInfiniteScroll(filtered) {
    disconnectVocabObserver();
    const sentinel = document.getElementById('vocabLoadSentinel');
    if (!sentinel || !Array.isArray(filtered) || view.vocabVisibleCount >= filtered.length) return;
    if (typeof IntersectionObserver === 'undefined') return;

    activeVocabObserver = new IntersectionObserver((entries) => {
      const hit = entries.some((entry) => entry.isIntersecting);
      if (!hit) return;
      const hasMore = appendNextVocabBatch(filtered);
      if (hasMore && activeVocabObserver) {
        const s = document.getElementById('vocabLoadSentinel');
        if (s) {
          const rect = s.getBoundingClientRect();
          if (rect.top <= (window.innerHeight || 800) + 650) {
            requestAnimationFrame(() => {
              if (!activeVocabObserver) return;
              const sNow = document.getElementById('vocabLoadSentinel');
              if (sNow) {
                activeVocabObserver.unobserve(sNow);
                activeVocabObserver.observe(sNow);
              }
            });
          }
        }
      }
    }, {
      root: null,
      rootMargin: '650px 0px',
      threshold: 0.01,
    });
    activeVocabObserver.observe(sentinel);
  }

  function renderCardLearnMiniBadge(wordId) {
    const rec = getWordLeitnerRecord(wordId);
    if (!rec) return '';
    if (rec.stage === 'known_initial' || rec.stage === 'graduated') {
      return `<span class="vcard-learn-pill is-known">✅ بلدم</span>`;
    }
    return `<span class="vcard-learn-pill is-cycle">📦 در لایتنر</span>`;
  }

  function renderMinimalVocabCard(item, eager = false, enterAnim = false) {
    const tierCls = `tier-${item.importanceTier}`;
    const enterCls = enterAnim ? ' vocab-card-enter' : '';
    const selectedYear = view.vocabYearFilter !== 'all' ? Number(view.vocabYearFilter) : null;
    const learnBadge = renderCardLearnMiniBadge(item.id);
    return `
      <article class="vocab-minimal-card${enterCls}" data-open-word="${escapeHtml(item.id)}" title="مشاهده جزئیات ${escapeHtml(item.word)}">
        ${renderSquareGlassImage(item.imageUrl, item.word, '', eager, item.id)}
        <div class="vocab-minimal-footer">
          <div class="vocab-minimal-word-row">
            <span class="vocab-minimal-word">${escapeHtml(item.word)}</span>
            <button type="button" class="speak-btn" data-speak="${escapeHtml(item.word)}" title="تلفظ صوتی">🔊</button>
          </div>
          <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap; margin:4px 0 6px;">
            ${renderDomainBadgeHtml(item, selectedYear)}
            ${learnBadge}
          </div>
          <div class="vocab-minimal-freq ${tierCls}">
            <span>${escapeHtml(item.importanceLabelFa)}</span>
            <span>${toFa(item.years.length)} دوره کنکور</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderLeitnerStepperHtml(rawRec) {
    const rec = normalizeLeitnerRecord(rawRec);
    if (!rec || rec.stage === 'known_initial') return '';

    const daily = Array.isArray(rec.dailySlots) ? rec.dailySlots : [];
    const ms = Array.isArray(rec.milestoneSlots) ? rec.milestoneSlots : [null, null, null, null];
    const nextFixIdx = (rec.stage === 'daily' && daily.length === DAILY_SLOTS_TARGET)
      ? daily.indexOf('cross')
      : -1;

    const dots = [];
    for (let i = 0; i < DAILY_SLOTS_TARGET; i++) {
      const slotVal = daily[i] || null;
      let cls = 'step-dot';
      let content = toFa(i + 1);
      let title = `خانهٔ ${toFa(i + 1)} از ۸`;
      if (slotVal === 'tick') {
        cls += ' done';
        content = '✓';
        title = `خانهٔ ${toFa(i + 1)}: تیک خورده ✓`;
      } else if (slotVal === 'cross') {
        cls += ' cross';
        if (i === nextFixIdx) cls += ' next-fix';
        content = '✗';
        title = `خانهٔ ${toFa(i + 1)}: ضربدر ✗ (در مرورهای بعدی با پاسخ درست به تیک تبدیل می‌شود)`;
      } else if (rec.stage === 'daily' && i === daily.length) {
        cls += ' current';
        title = `خانهٔ ${toFa(i + 1)}: نوبت فعلی`;
      }
      dots.push(`<span class="${cls}" title="${escapeHtml(title)}">${content}</span>`);
    }

    const milestoneSpecs = [
      { idx: 0, stg: 'day15', lbl: 'روز ۱۵', slotNum: 9 },
      { idx: 1, stg: 'day30', lbl: 'روز ۳۰', slotNum: 10 },
      { idx: 2, stg: 'day60', lbl: 'روز ۶۰', slotNum: 11 },
      { idx: 3, stg: 'day90', lbl: 'روز ۹۰', slotNum: 12 },
    ];
    const milestonesHtml = milestoneSpecs.map(({ idx, stg, lbl, slotNum }) => {
      const val = ms[idx];
      let cls = 'step-milestone';
      let text = lbl;
      if (val === 'tick') {
        cls += ' done';
        text = `✓ ${lbl}`;
      } else if (val === 'cross') {
        cls += ' cross';
        text = `✗ ${lbl}`;
      } else if (rec.stage === stg) {
        cls += ' current';
      }
      return `<span class="${cls}" title="خانهٔ ${toFa(slotNum)} (${lbl})">${text}</span>`;
    }).join('');

    return `
      <div class="leitner-stepper" aria-label="۱۲ خانهٔ چرخهٔ لایتنر">
        ${dots.join('')}
        <span style="color:var(--text-quaternary);">←</span>
        ${milestonesHtml}
      </div>
    `;
  }

  function renderLeitnerTopAuthBannerHtml() {
    if (authState.user && authState.user.username) {
      const uname = escapeHtml(authState.user.username);
      const syncText = authState.syncing
        ? '⏳ در حال ذخیرهٔ ابری...'
        : authState.dirty
          ? '🔄 ذخیره در مرورگر انجام شد · در انتظار همگام‌سازی ابری'
          : '✓ ذخیرهٔ دائمی ابری فعال است (موبایل و لپ‌تاپ)';
      return `
        <div class="leitner-auth-banner is-logged-in" id="leitnerAuthTopBar">
          <div class="leitner-auth-banner-text">
            <div class="leitner-auth-banner-title">☁️ متصل به حساب کاربری: <span class="ltr">${uname}</span></div>
            <div class="leitner-auth-banner-sub">${syncText}</div>
          </div>
          <button type="button" class="apple-btn-secondary" id="leitnerAuthTopBtn" data-open-auth="account" style="padding:7px 14px; font-size:0.78rem;">
            مدیریت حساب کاربری
          </button>
        </div>
      `;
    }
    return `
      <div class="leitner-auth-banner" id="leitnerAuthTopBar">
        <div class="leitner-auth-banner-text">
          <div class="leitner-auth-banner-title">☁️ ذخیرهٔ همیشگی تیک‌های لایتنر و درصد کنکورها</div>
          <div class="leitner-auth-banner-sub">
            بدون ورود هم می‌توانید مطالعه کنید؛ برای دسترسی در همهٔ دستگاه‌ها و اطمینان از ذخیرهٔ دائمی، در چند ثانیه وارد شوید.
          </div>
        </div>
        <button type="button" class="leitner-auth-cta-btn" id="leitnerAuthTopBtn" data-open-auth="1">
          👤 ورود / ثبت‌نام برای ذخیرهٔ دائمی پیشرفت
        </button>
      </div>
    `;
  }

  function renderLeitnerOverview(filteredPool) {
    const now = Date.now();
    const selectedYearNum = view.vocabYearFilter !== 'all' ? Number(view.vocabYearFilter) : null;

    const dueList = filteredPool
      .filter((w) => isWordDueNow(w.id, now))
      .sort((a, b) => (userState.leitner[a.id].nextDueAt || 0) - (userState.leitner[b.id].nextDueAt || 0));

    const unseenList = filteredPool.filter((w) => !getWordLeitnerRecord(w.id));
    const inDailyCount = filteredPool.filter((w) => (getWordLeitnerRecord(w.id) || {}).stage === 'daily').length;
    const inMilestonesCount = filteredPool.filter((w) => ['day15', 'day30', 'day60', 'day90'].includes((getWordLeitnerRecord(w.id) || {}).stage)).length;
    const graduatedOrKnownCount = filteredPool.filter((w) => isWordMasteredOrKnown(w.id)).length;
    const scheduledFutureList = filteredPool
      .filter((w) => isWordInLeitnerBox(w.id) && !isWordDueNow(w.id, now))
      .sort((a, b) => (userState.leitner[a.id].nextDueAt || 0) - (userState.leitner[b.id].nextDueAt || 0));

    const activeListTab = view.leitnerSubTab === 'graduated' ? 'graduated' : 'schedule';
    const authBannerHtml = renderLeitnerTopAuthBannerHtml();

    const pipelineHtml = `
      ${authBannerHtml}
      <div class="leitner-pipeline">
        <div class="leitner-stage-box ${dueList.length > 0 ? 'highlight-due' : ''}" style="cursor:${dueList.length > 0 ? 'pointer' : 'default'};" data-lpipeline="due">
          <span class="leitner-stage-num" style="color:var(--apple-orange)">${toFa(dueList.length)}</span>
          <span class="leitner-stage-title">🔔 سررسیدِ الان</span>
          <span class="leitner-stage-sub">آمادهٔ مرور امروز</span>
        </div>
        <div class="leitner-stage-box" style="cursor:${unseenList.length > 0 ? 'pointer' : 'default'};" data-lpipeline="new">
          <span class="leitner-stage-num" style="color:var(--apple-blue)">${toFa(unseenList.length)}</span>
          <span class="leitner-stage-title">✨ واژگان جدید</span>
          <span class="leitner-stage-sub">تعیین سطح اولیه</span>
        </div>
        <div class="leitner-stage-box" style="cursor:pointer;" data-lpipeline="schedule">
          <span class="leitner-stage-num" style="color:var(--apple-indigo)">${toFa(inDailyCount)}</span>
          <span class="leitner-stage-title">📆 چرخهٔ روزانه</span>
          <span class="leitner-stage-sub">تکمیل ۸ تیک روزانه</span>
        </div>
        <div class="leitner-stage-box" style="cursor:pointer;" data-lpipeline="schedule">
          <span class="leitner-stage-num" style="color:var(--apple-purple)">${toFa(inMilestonesCount)}</span>
          <span class="leitner-stage-title">🎯 روز ۱۵ / ۳۰ / ۶۰ / ۹۰</span>
          <span class="leitner-stage-sub">تثبیت بلندمدت (خانه‌های ۹ تا ۱۲)</span>
        </div>
      </div>
    `;

    // Direct 1-Click Launch Buttons for Specialized, General, and Both Together (Q3)
    const buildDirectDomainMeta = (domKey) => {
      const domPool = getVocabPoolForDomain(view.vocabYearFilter, domKey, '');
      const domDue = domPool.filter((w) => isWordDueNow(w.id, now)).length;
      const domNew = domPool.filter((w) => !getWordLeitnerRecord(w.id)).length;
      let subText = '';
      if (domDue > 0 && domNew > 0) {
        subText = `🔔 ${toFa(domDue)} مرور امروز + ✨ ${toFa(domNew)} واژهٔ جدید`;
      } else if (domDue > 0) {
        subText = `🔔 ${toFa(domDue)} واژهٔ سررسید امروز`;
      } else if (domNew > 0) {
        subText = `✨ ${toFa(domNew)} واژهٔ جدید آمادهٔ یادگیری`;
      } else {
        subText = `✅ تمام ${toFa(domPool.length)} واژه بررسی شده‌اند`;
      }
      return { total: domPool.length, due: domDue, unseen: domNew, subText };
    };

    const specMeta = buildDirectDomainMeta('specialized');
    const genMeta = buildDirectDomainMeta('general');
    const bothMeta = buildDirectDomainMeta('all');

    const heroCardHtml = `
      <div class="leitner-direct-hero">
        <div class="leitner-direct-hero-head">
          <div>
            <div class="leitner-overview-title">
              ${selectedYearNum ? `🚀 ورود مستقیم به جعبهٔ لایتنر کنکور ${toFa(selectedYearNum)}` : '🚀 ورود مستقیم به مطالعهٔ جعبهٔ لایتنر'}
            </div>
            <div class="leitner-overview-desc">
              با یک کلیک مستقیماً وارد مطالعهٔ دستهٔ دلخواه شوید (ابتدا سررسیدهای امروز و بلافاصله بعد واژگان جدید همان دسته نمایش داده می‌شوند).
            </div>
          </div>
          ${selectedYearNum && bothMeta.due === 0 && bothMeta.unseen === 0 ? `
            <button type="button" class="apple-btn-primary" data-go-quiz-year="${selectedYearNum}" style="padding:11px 18px; font-size:0.86rem; border-radius:12px;">
              ⚡ تست چهارگزینه‌ای کنکور ${toFa(selectedYearNum)} ←
            </button>
          ` : ''}
        </div>

        <div class="leitner-direct-grid">
          <button type="button" class="leitner-direct-btn is-specialized" id="startLeitnerSpecBtn" data-start-leitner-domain="specialized">
            <span class="ldirect-title">🧠 ورود به واژگان تخصصی</span>
            <span class="ldirect-meta">${escapeHtml(specMeta.subText)}</span>
            <span class="ldirect-cta">شروع مطالعه (${toFa(specMeta.total)} واژه) ←</span>
          </button>

          <button type="button" class="leitner-direct-btn is-general" id="startLeitnerGenBtn" data-start-leitner-domain="general">
            <span class="ldirect-title">🌐 ورود به واژگان عمومی</span>
            <span class="ldirect-meta">${escapeHtml(genMeta.subText)}</span>
            <span class="ldirect-cta">شروع مطالعه (${toFa(genMeta.total)} واژه) ←</span>
          </button>

          <button type="button" class="leitner-direct-btn is-both" id="startLeitnerBothBtn" data-start-leitner-domain="all">
            <span class="ldirect-title">📚 ورود به هر دو با هم</span>
            <span class="ldirect-meta">${escapeHtml(bothMeta.subText)}</span>
            <span class="ldirect-cta">شروع مطالعهٔ جامع (${toFa(bothMeta.total)} واژه) ←</span>
          </button>
        </div>
      </div>
    `;

    const subTabsHtml = `
      <div class="pill-tabs" style="margin-bottom:16px;" id="leitnerListsTabs">
        <button type="button" class="pill-tab ${activeListTab === 'schedule' ? 'active' : ''}" data-lsub="schedule">📅 نوبت‌های آینده (${toFa(scheduledFutureList.length)})</button>
        <button type="button" class="pill-tab ${activeListTab === 'graduated' ? 'active' : ''}" data-lsub="graduated">🏆 تثبیت‌شده / بلد (${toFa(graduatedOrKnownCount)})</button>
      </div>
    `;

    let subTabBody = '';
    if (activeListTab === 'graduated') {
      const masteredList = filteredPool.filter((w) => isWordMasteredOrKnown(w.id));
      subTabBody = `
        <div class="leitner-card-wrap">
          <div class="leitner-card-surface">
            <h3 style="font-size:1.05rem; font-weight:800; margin-bottom:6px;">🏆 واژگان تثبیت‌شده و مسلط</h3>
            <p style="font-size:0.82rem; color:var(--text-secondary); margin-bottom:16px;">
              واژگانی که با موفقیت هر ۱۲ تیک لایتنر را تکمیل کرده‌اند یا به عنوان «بلدم» علامت‌گذاری شده‌اند.
            </p>
            ${masteredList.length === 0 ? `
              <div style="text-align:center; padding:32px; color:var(--text-secondary);">هنوز واژه‌ای در این دسته ثبت نشده است.</div>
            ` : `
              <div style="display:flex; flex-direction:column; gap:8px; max-height:460px; overflow-y:auto;">
                ${masteredList.map((w) => {
                  const r = getWordLeitnerRecord(w.id);
                  const isInitKnown = r && r.stage === 'known_initial';
                  return `
                    <div class="lazy-leitner-row" style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; padding:10px 14px; background:var(--bg-canvas); border:1px solid var(--border-hairline); border-radius:12px;">
                      <div>
                        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                          <span class="ltr" style="font-weight:800; font-size:0.95rem;">${escapeHtml(w.word)}</span>
                          ${renderDomainBadgeHtml(w, selectedYearNum)}
                          <span style="font-size:0.81rem; color:var(--text-secondary);">${escapeHtml(w.meaningFa)}</span>
                        </div>
                        <div style="font-size:0.73rem; color:var(--apple-green); font-weight:700; margin-top:3px;">
                          ${isInitKnown ? '✅ بلدم (خارج از چرخهٔ لایتنر)' : '🎓 فارغ‌التحصیل ۱۲ تیک لایتنر'}
                        </div>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <button type="button" class="icon-circle-btn" style="width:30px;height:30px;" data-open-word="${escapeHtml(w.id)}">↗</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
        </div>
      `;
    } else {
      subTabBody = `
        <div class="leitner-card-wrap">
          <div class="leitner-card-surface">
            <h3 style="font-size:1.05rem; font-weight:800; margin-bottom:6px;">📅 واژگان در صف انتظار مرور لایتنر</h3>
            <p style="font-size:0.82rem; color:var(--text-secondary); margin-bottom:16px;">
              با زدن «بلد نیستم»، واژه وارد چرخهٔ ۱۲ خانه‌ای لایتنر شده و خانهٔ اول تیک می‌خورد؛ پس از تکمیل هر <strong>۸ تیک روزانه</strong> (تبدیل همهٔ ضربدرها به تیک)، در ایستگاه‌های <strong>روز ۱۵، ۳۰، ۶۰ و ۹۰</strong> تثبیت نهایی می‌شود.
            </p>
            ${scheduledFutureList.length === 0 ? `
              <div style="text-align:center; padding:32px; color:var(--text-secondary);">واژه‌ای در صف انتظار آینده نیست.</div>
            ` : `
              <div style="display:flex; flex-direction:column; gap:8px; max-height:460px; overflow-y:auto;">
                ${scheduledFutureList.map((w) => {
                  const r = getWordLeitnerRecord(w.id);
                  const badge = getStageBadgeInfo(r);
                  return `
                    <div class="lazy-leitner-row" style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; padding:10px 14px; background:var(--bg-canvas); border:1px solid var(--border-hairline); border-radius:12px;">
                      <div>
                        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                          <span class="ltr" style="font-weight:800; font-size:0.95rem;">${escapeHtml(w.word)}</span>
                          ${renderDomainBadgeHtml(w, selectedYearNum)}
                          <span style="font-size:0.81rem; color:var(--text-secondary);">${escapeHtml(w.meaningFa)}</span>
                        </div>
                        <div style="font-size:0.73rem; color:var(--apple-indigo); font-weight:700; margin-top:3px;">${escapeHtml(badge.label)}</div>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:0.75rem; font-weight:750; color:var(--apple-orange); background:var(--apple-orange-soft); padding:4px 10px; border-radius:99px;">
                          ⏳ ${formatRemainingTimeFa(r.nextDueAt, now)}
                        </span>
                        <button type="button" class="icon-circle-btn" style="width:30px;height:30px;" data-open-word="${escapeHtml(w.id)}">↗</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
        </div>
      `;
    }

    return `
      ${pipelineHtml}
      ${heroCardHtml}
      ${subTabsHtml}
      ${subTabBody}
    `;
  }

  // ==========================================================================
  // Leitner Session History Engine & Zero-Jump In-Place Study Workspace
  // ==========================================================================
  function getLeitnerFilterKey() {
    return `${view.vocabYearFilter}::${view.leitnerStudyDomain || 'all'}`;
  }

  function findVocabItemById(wid) {
    if (!wid) return null;
    return vocabByWord.get(String(wid).toLowerCase())
      || getVocab().find((x) => x.id === wid)
      || null;
  }

  function startLeitnerDirectSession(domainKey = 'all', queueFilter = 'combined') {
    const cleanDomain = (domainKey === 'general' || domainKey === 'specialized') ? domainKey : 'all';
    view.leitnerStudyDomain = cleanDomain;
    view.vocabMode = 'leitner';
    const pool = getVocabPoolForDomain(view.vocabYearFilter, cleanDomain, '');
    const now = Date.now();

    const dueList = pool
      .filter((w) => isWordDueNow(w.id, now))
      .sort((a, b) => (userState.leitner[a.id].nextDueAt || 0) - (userState.leitner[b.id].nextDueAt || 0));
    const unseenList = pool.filter((w) => !getWordLeitnerRecord(w.id));

    let activeQueue = [];
    let sessionMode = 'combined';
    if (queueFilter === 'due') {
      activeQueue = dueList.length > 0 ? dueList : unseenList;
      sessionMode = dueList.length > 0 ? 'due' : 'new';
    } else if (queueFilter === 'new') {
      activeQueue = unseenList.length > 0 ? unseenList : dueList;
      sessionMode = unseenList.length > 0 ? 'new' : 'due';
    } else {
      // Q3: Due words of that category first, immediately followed by new words of that category
      activeQueue = [...dueList, ...unseenList];
      sessionMode = 'combined';
    }

    const dueIdSet = new Set(dueList.map((w) => w.id));
    view.leitnerSession = {
      mode: sessionMode,
      domain: cleanDomain,
      dueCount: dueList.length,
      dueIdSet,
      filterKey: getLeitnerFilterKey(),
      wordIds: activeQueue.map((w) => w.id),
      cursor: 0,
      history: {},
    };
    view.leitnerSubTab = sessionMode;
    view.leitnerStudying = true;
    view.leitnerRevealed = false;
  }

  function startLeitnerStudySession(requestedMode) {
    const qFilter = (requestedMode === 'due' || requestedMode === 'new') ? requestedMode : 'combined';
    startLeitnerDirectSession(view.leitnerStudyDomain || 'all', qFilter);
  }

  function ensureLeitnerSession(filteredPool) {
    const fKey = getLeitnerFilterKey();
    if (view.leitnerSession && view.leitnerSession.filterKey === fKey) {
      return view.leitnerSession;
    }
    const pool = Array.isArray(filteredPool) ? filteredPool : getFilteredVocab();
    const now = Date.now();
    const dueList = pool
      .filter((w) => isWordDueNow(w.id, now))
      .sort((a, b) => (userState.leitner[a.id].nextDueAt || 0) - (userState.leitner[b.id].nextDueAt || 0));
    const unseenList = pool.filter((w) => !getWordLeitnerRecord(w.id));
    const activeQueue = [...dueList, ...unseenList];

    view.leitnerSession = {
      mode: 'combined',
      domain: view.leitnerStudyDomain || 'all',
      dueCount: dueList.length,
      dueIdSet: new Set(dueList.map((w) => w.id)),
      filterKey: fKey,
      wordIds: activeQueue.map((w) => w.id),
      cursor: 0,
      history: {},
    };
    return view.leitnerSession;
  }

  function syncTopNavDueBadges() {
    const dueCount = getVocab().filter((w) => isWordDueNow(w.id)).length;
    const navVocabBadge = document.getElementById('navVocabBadge');
    if (navVocabBadge) {
      navVocabBadge.textContent = dueCount > 0 ? `${toFa(dueCount)} مرور` : toFa(getVocab().length);
    }
    const mobDot = document.getElementById('mobDueDot');
    if (mobDot) mobDot.style.display = dueCount > 0 ? 'block' : 'none';
  }

  function updateLeitnerStudyInPlace(didSwitchCard = false) {
    const cardMount = document.getElementById('leitnerStudyCardMount');
    const dockEl = document.getElementById('leitnerFloatingDock');
    if (!cardMount || !dockEl) {
      render();
      return;
    }
    const filteredPool = getFilteredVocab();
    const session = ensureLeitnerSession(filteredPool);
    if (didSwitchCard && window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    const isFinished = session.wordIds.length === 0 || session.cursor >= session.wordIds.length;
    cardMount.innerHTML = renderLeitnerStudyCardArea(session, filteredPool);
    if (isFinished) {
      dockEl.style.display = 'none';
      dockEl.innerHTML = '';
    } else {
      dockEl.style.display = '';
      dockEl.innerHTML = renderLeitnerStudyDockInner(session);
    }
    syncTopNavDueBadges();
    syncLoadedGlassMedia(cardMount);
  }

  function recordLeitnerSessionAnswer(wid, isYes) {
    const session = ensureLeitnerSession(getFilteredVocab());
    if (!session || !wid) return;

    let entry = session.history[wid];
    if (!entry) {
      const wasInBox = isWordInLeitnerBox(wid);
      const existing = userState.leitner[wid]
        ? JSON.parse(JSON.stringify(userState.leitner[wid]))
        : null;
      entry = {
        prevRecord: existing,
        wasInitial: !wasInBox,
        chosen: isYes ? 'yes' : 'no',
      };
      session.history[wid] = entry;
    } else {
      // Restore baseline before re-applying edited answer so counters never double-increment
      if (entry.prevRecord) {
        userState.leitner[wid] = JSON.parse(JSON.stringify(entry.prevRecord));
      } else {
        delete userState.leitner[wid];
      }
      entry.chosen = isYes ? 'yes' : 'no';
    }

    if (entry.wasInitial) {
      handleInitialEncounter(wid, isYes);
    } else {
      handleLeitnerReview(wid, isYes);
    }

    session.cursor = Math.min(session.wordIds.length, session.cursor + 1);
    const nextWid = session.wordIds[session.cursor];
    view.leitnerRevealed = Boolean(nextWid && session.history[nextWid]);
    updateLeitnerStudyInPlace(true);
  }

  function leitnerGoPrev() {
    const session = view.leitnerSession;
    if (!session || session.cursor <= 0) return;
    session.cursor -= 1;
    const prevWid = session.wordIds[session.cursor];
    view.leitnerRevealed = Boolean(prevWid && session.history[prevWid]);
    updateLeitnerStudyInPlace(true);
  }

  function leitnerGoNext() {
    const session = view.leitnerSession;
    if (!session || session.cursor >= session.wordIds.length) return;
    const curWid = session.wordIds[session.cursor];
    // Cannot skip an unanswered card
    if (!curWid || !session.history[curWid]) return;
    session.cursor += 1;
    const nextWid = session.wordIds[session.cursor];
    view.leitnerRevealed = Boolean(nextWid && session.history[nextWid]);
    updateLeitnerStudyInPlace(true);
  }

  function renderLeitnerStudyCardArea(session, filteredPool) {
    const now = Date.now();
    const selectedYearNum = view.vocabYearFilter !== 'all' ? Number(view.vocabYearFilter) : null;
    const totalCount = session.wordIds.length;
    const isFinished = totalCount === 0 || session.cursor >= totalCount;

    if (isFinished) {
      const dueRemaining = filteredPool.filter((w) => isWordDueNow(w.id, now)).length;
      const unseenRemaining = filteredPool.filter((w) => !getWordLeitnerRecord(w.id)).length;
      const scopeCompletedInLeitner = dueRemaining === 0 && unseenRemaining === 0;
      const activeDom = session.domain || view.leitnerStudyDomain || 'all';
      const allYearPool = selectedYearNum ? getVocabPoolForDomain(view.vocabYearFilter, 'all', '') : [];
      const fullYearDone = selectedYearNum && allYearPool.every((w) => Boolean(getWordLeitnerRecord(w.id)) && !isWordDueNow(w.id, now));
      return `
        <div class="leitner-study-header">
          <button type="button" class="leitner-exit-btn" id="exitLeitnerStudyBtn" data-exit-leitner-study="1">
            <span>←</span>
            <span>بازگشت به نمای کلی لایتنر</span>
          </button>
          <div style="font-size:0.86rem; font-weight:750; color:var(--apple-green);">
            ✅ پایان نوبت مطالعه
          </div>
        </div>

        <div class="leitner-card-surface" style="text-align:center; padding:44px 24px;">
          <div style="font-size:2.8rem; margin-bottom:12px;">🎉</div>
          <h3 style="font-size:1.24rem; font-weight:800; margin-bottom:8px;">
            ${scopeCompletedInLeitner
              ? (selectedYearNum
                  ? (activeDom === 'general'
                      ? `لایتنر واژگان عمومی کنکور ${toFa(selectedYearNum)} به پایان رسید!`
                      : activeDom === 'specialized'
                        ? `لایتنر واژگان تخصصی کنکور ${toFa(selectedYearNum)} به پایان رسید!`
                        : `لایتنر واژگان کنکور ${toFa(selectedYearNum)} به پایان رسید!`)
                  : (activeDom === 'general'
                      ? 'تمامی واژگان بخش زبان عمومی در لایتنر بررسی شدند!'
                      : activeDom === 'specialized'
                        ? 'تمامی واژگان بخش زبان تخصصی در لایتنر بررسی شدند!'
                        : 'تمامی واژگان فعلی در لایتنر بررسی شدند!'))
              : 'تمام مرورهای این نوبت مطالعه انجام شد!'}
          </h3>
          <p style="font-size:0.88rem; color:var(--text-secondary); margin-bottom:24px; max-width:480px; margin-inline:auto;">
            ${scopeCompletedInLeitner
              ? (selectedYearNum
                  ? (fullYearDone
                      ? `تبریک! اکنون تمام واژگان کنکور ${toFa(selectedYearNum)} را بررسی کردید. می‌توانید تست چهارگزینه‌ای این سال را شروع کنید.`
                      : `واژگان این دسته در کنکور ${toFa(selectedYearNum)} کامل شد. می‌توانید دستهٔ دیگر را مرور کنید یا تست چهارگزینه‌ای بزنید.`)
                  : 'تمامی واژگان این دسته در جدول زمان‌بندی روزهای آینده قرار دارند.')
              : 'برای تثبیت بلندمدت، در روزهای آینده طبق زمان‌بندی سررسید مجدداً به لایتنر سر بزنید.'}
          </p>
          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
            ${totalCount > 0 ? `
              <button type="button" class="apple-btn-secondary" id="leitnerBackFromDoneBtn" style="padding:13px 20px; font-size:0.9rem; border-radius:14px;">
                → بازگشت به آخرین کارت
              </button>
            ` : ''}
            ${selectedYearNum ? `
              <button type="button" class="apple-btn-primary" data-go-quiz-year="${selectedYearNum}" style="padding:13px 22px; font-size:0.92rem; border-radius:14px;">
                ⚡ شروع تست چهارگزینه‌ای کنکور ${toFa(selectedYearNum)} ←
              </button>
            ` : ''}
            <button type="button" class="apple-btn-secondary" id="exitLeitnerDoneBtn" data-exit-leitner-study="1" style="padding:13px 22px; font-size:0.92rem; border-radius:14px;">
              ← بازگشت به نمای کلی لایتنر
            </button>
          </div>
        </div>
      `;
    }

    const curWid = session.wordIds[session.cursor];
    const nextWid = session.wordIds[session.cursor + 1] || null;
    const item = findVocabItemById(curWid);
    const nextItem = findVocabItemById(nextWid);
    if (!item) return '';

    preloadImagesIdle([
      resolveLiveAiImageSrc(item.imageUrl, item.id),
      nextItem && resolveLiveAiImageSrc(nextItem.imageUrl, nextItem.id),
    ]);

    const rec = getWordLeitnerRecord(item.id);
    const histEntry = session.history[item.id] || null;
    const isDueItem = Boolean((session.dueIdSet && session.dueIdSet.has(item.id)) || session.mode === 'due');
    const stageInfo = getStageBadgeInfo(rec);
    const appsList = Array.isArray(item.appearances) ? item.appearances : [];
    const sampleApp = selectedYearNum
      ? (appsList.find((ap) => ap.year === selectedYearNum && findSection(ap.year, ap.sectionId))
        || appsList.find((ap) => ap.year === selectedYearNum)
        || appsList.find((ap) => findSection(ap.year, ap.sectionId))
        || appsList[0]
        || null)
      : (appsList.find((ap) => findSection(ap.year, ap.sectionId)) || appsList[0] || null);

    const currentProgressNum = session.cursor + 1;
    const progressPct = Math.min(100, Math.round((currentProgressNum / Math.max(1, totalCount)) * 100));

    return `
      <!-- Distraction-Free Study Header -->
      <div class="leitner-study-header">
        <button type="button" class="leitner-exit-btn" id="exitLeitnerStudyBtn" data-exit-leitner-study="1" title="خروج از حالت مطالعه">
          <span>←</span>
          <span>خروج از مطالعه</span>
        </button>

        <div class="leitner-study-progress-wrap">
          <span class="leitner-study-counter">
            ${isDueItem
              ? `مرور سررسید · واژهٔ ${toFa(currentProgressNum)} از ${toFa(totalCount)}`
              : `واژهٔ جدید · ${toFa(currentProgressNum)} از ${toFa(totalCount)}`}
          </span>
          <div class="leitner-progress-track">
            <div class="leitner-progress-bar" style="width: ${progressPct}%"></div>
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="unit-type-tag ${stageInfo.cls}">${escapeHtml(stageInfo.label)}</span>
          ${renderDomainBadgeHtml(item, selectedYearNum)}
        </div>
      </div>

      <!-- Flashcard Surface -->
      <div class="leitner-card-surface">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="unit-type-tag ${stageInfo.cls}">${escapeHtml(stageInfo.label)}</span>
            ${renderDomainBadgeHtml(item, selectedYearNum)}
          </div>
          <span style="font-size:0.76rem; color:var(--text-secondary); font-weight:600;">
            تکرار در ${toFa(item.years.length)} کنکور (${item.years.map(toFa).join('، ')})
          </span>
        </div>

        ${rec ? renderLeitnerStepperHtml(rec) : ''}

        ${histEntry ? `
          <div style="text-align:center; margin-top:6px;">
            <div class="leitner-prev-answer-banner">
              ${histEntry.chosen === 'yes'
                ? '✅ پاسخ ثبت‌شده در این نوبت: بلدم — برای ویرایش کافیست دکمهٔ دیگر را بزنید'
                : '❌ پاسخ ثبت‌شده در این نوبت: بلد نیستم — برای ویرایش کافیست دکمهٔ دیگر را بزنید'}
            </div>
          </div>
        ` : ''}

        <!-- Word Display -->
        <div style="display:flex; justify-content:center; align-items:center; gap:12px; margin:20px 0 16px;" class="ltr">
          <span style="font-size:2.2rem; font-weight:800; letter-spacing:-0.02em;">${escapeHtml(item.word)}</span>
          <span style="font-size:1.05rem; color:var(--text-tertiary); font-weight:600;">${escapeHtml(item.pos || '')}</span>
          <button type="button" class="speak-btn" data-speak="${escapeHtml(item.word)}" title="پخش تلفظ">🔊</button>
        </div>

        ${!view.leitnerRevealed ? `
          <!-- Front of Card: No Image Shown Initially -->
          <div style="text-align:center; padding:32px 16px 12px;">
            <p style="font-size:0.88rem; color:var(--text-secondary); margin-bottom:20px;">
              آیا معنی و کاربرد این واژه را در ذهن دارید؟
            </p>
            <button type="button" class="apple-btn-primary" id="revealLeitnerBtn" style="padding:14px 32px; font-size:0.98rem; border-radius:14px;">
              👁️ نمایش معنی و مثال‌ها
            </button>
          </div>
        ` : `
          <!-- Back of Card: Image & Examples Revealed (Opacity-only animation, zero transform/jump) -->
          <div class="explanation-box leitner-smooth-reveal" style="margin-top:16px;">
            <div class="leitner-square-frame">
              ${renderSquareGlassImage(item.imageUrl, item.word, '', true, item.id)}
            </div>

            <div style="font-size:1.24rem; font-weight:800; color:var(--apple-blue); margin-bottom:12px; line-height:1.5; text-align:center;">
              ${escapeHtml(item.meaningFa)}
            </div>

            ${renderWordExamplesHtml(item)}

            <div class="ltr" style="font-size:0.88rem; color:var(--text-secondary); margin-top:14px; margin-bottom:8px; line-height:1.55;">
              ${escapeHtml(item.defEn)}
            </div>

            ${item.synonyms && item.synonyms.length ? `
              <div class="ltr" style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:10px;">
                <strong>Synonyms:</strong> ${escapeHtml(item.synonyms.join(', '))}
              </div>
            ` : ''}

            ${sampleApp ? renderKonkoorAppearanceCard(item, sampleApp) : ''}
          </div>
        `}
      </div>
    `;
  }

  function renderLeitnerStudyDockInner(session) {
    if (!session || session.wordIds.length === 0 || session.cursor >= session.wordIds.length) {
      return '';
    }
    const curWid = session.wordIds[session.cursor];
    const item = findVocabItemById(curWid);
    if (!item) return '';

    const histEntry = session.history[item.id] || null;
    const isInitialForButtons = histEntry ? histEntry.wasInitial : !isWordInLeitnerBox(item.id);
    const chosenAns = histEntry ? histEntry.chosen : null;

    const canGoPrev = session.cursor > 0;
    const canGoNext = Boolean(histEntry) && session.cursor < session.wordIds.length;

    return `
      <button type="button" class="leitner-nav-pill" id="leitnerPrevBtn" ${!canGoPrev ? 'disabled' : ''} title="کلمهٔ قبلی (کلید جهت راست)">
        → قبلی
      </button>

      <div class="leitner-dock-center">
        ${!view.leitnerRevealed ? `
          <button type="button" class="leitner-dock-btn reveal-btn" id="floatingRevealBtn">
            👁️ دیدن معنی (فاصله / اسپیس)
          </button>
        ` : `
          <button type="button" class="leitner-dock-btn no-btn ${chosenAns === 'no' ? 'is-chosen' : ''}" data-leitner-ans="${escapeHtml(item.id)}::no" title="کلید ۱ کیبورد">
            ${isInitialForButtons ? '❌ بلد نیستم (فردا بپرس)' : '❌ بلد نبودم (فردا بپرس)'}
          </button>
          <button type="button" class="leitner-dock-btn yes-btn ${chosenAns === 'yes' ? 'is-chosen' : ''}" data-leitner-ans="${escapeHtml(item.id)}::yes" title="کلید ۲ کیبورد">
            ${isInitialForButtons ? '✅ بلدم (تثبیت)' : '✅ بلدم (پیشروی در لایتنر)'}
          </button>
        `}
      </div>

      <button type="button" class="leitner-nav-pill" id="leitnerNextBtn" ${!canGoNext ? 'disabled' : ''} title="کلمهٔ بعدی (کلید جهت چپ)">
        بعدی ←
      </button>
    `;
  }

  function renderLeitnerStudyWorkspace(filteredPool) {
    const session = ensureLeitnerSession(filteredPool);
    const isFinished = session.wordIds.length === 0 || session.cursor >= session.wordIds.length;
    return `
      <div class="leitner-study-container">
        <div id="leitnerStudyCardMount">
          ${renderLeitnerStudyCardArea(session, filteredPool)}
        </div>
        <div class="leitner-floating-dock" id="leitnerFloatingDock" style="${isFinished ? 'display:none;' : ''}">
          ${isFinished ? '' : renderLeitnerStudyDockInner(session)}
        </div>
      </div>
    `;
  }

    function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getWordsForQuizYear(year) {
    const yr = Number(year);
    const words = getVocab().filter((w) => Array.isArray(w.years) && w.years.includes(yr));
    return words.slice().sort((a, b) => {
      const appA = (a.appearances || []).find((ap) => ap.year === yr);
      const appB = (b.appearances || []).find((ap) => ap.year === yr);
      const qA = appA && appA.qNum ? appA.qNum : 999;
      const qB = appB && appB.qNum ? appB.qNum : 999;
      if (qA !== qB) return qA - qB;
      return (b.importanceScore || 0) - (a.importanceScore || 0);
    });
  }

  function createYearQuizSession(year, shuffleOrder = false) {
    const yr = Number(year);
    const allVocab = getVocab();
    let yearWords = getWordsForQuizYear(yr);
    if (shuffleOrder) {
      yearWords = shuffleArray(yearWords);
    }

    const items = yearWords.map((target) => {
      const samePos = allVocab.filter((c) => c.id !== target.id && c.meaningFa !== target.meaningFa && c.pos === target.pos);
      const otherPool = allVocab.filter((c) => c.id !== target.id && c.meaningFa !== target.meaningFa && c.pos !== target.pos);
      const candPool = [...shuffleArray(samePos), ...shuffleArray(otherPool)];
      const distractors = [];
      const usedMeanings = new Set([target.meaningFa]);
      for (const cand of candPool) {
        if (distractors.length >= 3) break;
        if (!usedMeanings.has(cand.meaningFa)) {
          usedMeanings.add(cand.meaningFa);
          distractors.push(cand.id);
        }
      }
      const optionIds = shuffleArray([target.id, ...distractors]);
      const correctOpt = optionIds.indexOf(target.id) + 1;
      return {
        wordId: target.id,
        optionIds,
        correctOpt,
      };
    });

    const now = Date.now();
    const session = {
      year: yr,
      items,
      currentIndex: 0,
      answers: {},
      finishedScreen: false,
      startedAt: now,
    };
    userState.vocabYearQuiz.sessions[yr] = session;
    markEntityUpdated(`qsess:${yr}`, now);
    saveState();
    return session;
  }

  function renderQuizTabHub() {
    return `
      <div class="view-fade">
        ${renderVocabYearQuizMode()}
      </div>
    `;
  }

  function renderVocabYearQuizMode() {
    const validYears = getVocabYearsList();
    if (view.quizYear && validYears.includes(Number(view.quizYear))) {
      return renderVocabQuizYearSession(Number(view.quizYear));
    }
    return renderVocabQuizYearsGrid(validYears);
  }

  function renderVocabQuizYearsGrid(years) {
    const completedMap = (userState.vocabYearQuiz && userState.vocabYearQuiz.completed) || {};
    const sessionsMap = (userState.vocabYearQuiz && userState.vocabYearQuiz.sessions) || {};
    const checkedCount = years.filter((yr) => completedMap[yr] && completedMap[yr].checked).length;
    const totalPct = years.length ? Math.round((checkedCount / years.length) * 100) : 0;
    const minYr = years.length ? years[years.length - 1] : 1393;
    const maxYr = years.length ? years[0] : 1405;

    return `
      <div class="quiz-years-overview">
        <div style="max-width:660px;">
          <div style="font-size:0.78rem; font-weight:750; color:var(--apple-blue); margin-bottom:4px;">⚡ تست چهارگزینه‌ای تفکیک‌شده بر اساس سال کنکور</div>
          <h2 style="font-size:1.14rem; font-weight:800; margin-bottom:6px;">فهرست سال‌های کنکور ارشد (${toFa(minYr)} تا ${toFa(maxYr)})</h2>
          <p style="font-size:0.84rem; color:var(--text-secondary); line-height:1.8;">
            هر سال را که انتخاب کنید، سوالات واژگان همان سال <strong>دانه به دانه</strong> نمایش داده می‌شوند. پس از پایان همهٔ سوالات یک سال، به اختیار خودتان می‌توانید <strong>دوباره آن را بزنید</strong> یا <strong>آن سال تیک بخورد</strong> (و هر زمان بعداً هم خواستید دوباره تستش را بزنید).
          </p>
        </div>
        <div style="min-width:210px; background:var(--bg-canvas); border:1px solid var(--border-hairline); border-radius:14px; padding:12px 16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:0.78rem; font-weight:700; color:var(--text-secondary);">سال‌های تیک‌خورده:</span>
            <span style="font-size:0.95rem; font-weight:800; color:var(--apple-green);">${toFa(checkedCount)} از ${toFa(years.length)} سال ✓</span>
          </div>
          <div class="quiz-progress-track">
            <div class="quiz-progress-fill done" style="width:${totalPct}%;"></div>
          </div>
        </div>
      </div>

      <div class="quiz-years-grid">
        ${years.map((yr) => {
          const yearWords = getWordsForQuizYear(yr);
          const totalWords = yearWords.length;
          const comp = completedMap[yr] && completedMap[yr].checked ? completedMap[yr] : null;
          const sess = sessionsMap[yr] || null;
          const ansCount = sess && sess.answers ? Object.keys(sess.answers).length : 0;
          const hasActiveSession = Boolean(sess && ansCount > 0);
          const progressPct = hasActiveSession && totalWords
            ? Math.round((ansCount / totalWords) * 100)
            : (comp ? 100 : 0);

          let cardCls = 'quiz-year-card';
          if (comp) cardCls += ' is-checked';
          if (hasActiveSession) cardCls += ' in-progress';

          let statusBadgeHtml = '';
          if (comp) {
            statusBadgeHtml = `<span class="quiz-check-badge">✅ تیک‌خورده (${toFa(comp.pct)}٪)</span>`;
          } else if (hasActiveSession) {
            statusBadgeHtml = `<span class="quiz-progress-badge">⏳ ${toFa(ansCount)} از ${toFa(totalWords)} پاسخ‌داده‌شده</span>`;
          } else {
            statusBadgeHtml = `<span class="quiz-idle-badge">آمادهٔ شروع</span>`;
          }

          let ctaText = `شروع تست سال ${toFa(yr)} ←`;
          if (hasActiveSession) {
            ctaText = sess.finishedScreen
              ? `مشاهدهٔ جمع‌بندی سال ${toFa(yr)} ←`
              : `ادامه از سوال ${toFa(Math.min(totalWords, (sess.currentIndex || 0) + 1))} ←`;
          } else if (comp) {
            ctaText = `تست مجدد این سال ↺`;
          }

          return `
            <article class="${cardCls}" data-open-qyear="${yr}">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                  <span class="exam-year-pill">کنکور ${toFa(yr)}</span>
                  ${statusBadgeHtml}
                </div>
                <h3 style="font-size:1.15rem; font-weight:800; margin-top:10px;">تست واژگان کنکور ${toFa(yr)}</h3>
                <div style="font-size:0.81rem; color:var(--text-secondary); margin-top:3px;">
                  ${toFa(totalWords)} سوال چهارگزینه‌ای از واژگان کلیدی سال ${toFa(yr)}
                </div>
              </div>

              <div>
                <div class="quiz-progress-track" style="margin-bottom:8px;">
                  <div class="quiz-progress-fill ${comp && !hasActiveSession ? 'done' : ''}" style="width:${progressPct}%;"></div>
                </div>
                ${comp ? `
                  <div style="font-size:0.76rem; color:var(--text-secondary); display:flex; justify-content:space-between; align-items:center;">
                    <span>آخرین نتیجهٔ ثبت‌شده: <strong>${toFa(comp.correct)} از ${toFa(comp.total)} صحیح</strong></span>
                    ${hasActiveSession ? `<span style="color:var(--apple-blue); font-weight:700;">در حال تست مجدد (${toFa(ansCount)}/${toFa(totalWords)})</span>` : ''}
                  </div>
                ` : hasActiveSession ? `
                  <div style="font-size:0.76rem; color:var(--apple-blue); font-weight:650;">
                    پیشرفت فعلی: ${toFa(ansCount)} از ${toFa(totalWords)} سوال
                  </div>
                ` : `
                  <div style="font-size:0.76rem; color:var(--text-tertiary);">
                    پاسخگویی تک‌به‌تک با بازخورد فوری و مثال ساده
                  </div>
                `}
              </div>

              <div class="exam-card-footer">
                <span class="cta-link">${ctaText}</span>
                ${comp ? `
                  <button type="button" class="apple-btn-secondary" style="padding:4px 10px; font-size:0.73rem;" data-uncheck-qyear="${yr}" title="برداشتن تیک این سال">
                    حذف تیک
                  </button>
                ` : ''}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderVocabQuizYearSession(year) {
    if (vocabByWord.size === 0) indexAllData();
    let session = userState.vocabYearQuiz.sessions[year];
    const expectedWords = getWordsForQuizYear(year);
    if (!session || !Array.isArray(session.items) || session.items.length === 0) {
      const wasChecked = Boolean(userState.vocabYearQuiz.completed[year] && userState.vocabYearQuiz.completed[year].checked);
      session = createYearQuizSession(year, wasChecked);
    }

    const total = session.items.length;
    if (total === 0 || expectedWords.length === 0) {
      return `<div style="text-align:center; padding:48px 20px; color:var(--text-secondary);">سوالی برای این سال یافت نشد.</div>`;
    }

    const answers = session.answers || {};
    let answeredCount = 0;
    let correctCount = 0;
    let wrongCount = 0;
    const wrongEntries = [];

    for (const entry of session.items) {
      const ch = answers[entry.wordId];
      if (ch) {
        answeredCount++;
        if (ch === entry.correctOpt) {
          correctCount++;
        } else {
          wrongCount++;
          const wObj = vocabByWord.get(entry.wordId.toLowerCase());
          if (wObj) wrongEntries.push({ entry, word: wObj, chosen: ch });
        }
      }
    }

    const pct = total ? Math.round((correctCount / total) * 100) : 0;
    const compRecord = userState.vocabYearQuiz.completed[year];
    const isAlreadyChecked = Boolean(compRecord && compRecord.checked);

    // END-OF-YEAR SUMMARY & USER CHOICE SCREEN
    if (session.finishedScreen) {
      return `
        <div style="max-width:760px; margin:0 auto;">
          <div class="breadcrumb-bar">
            <button class="back-btn" id="backToQuizYearsBtn">→ بازگشت به فهرست سال‌ها</button>
            ${isAlreadyChecked ? `<span class="quiz-check-badge">✅ این سال قبلاً تیک خورده است</span>` : ''}
          </div>

          <div class="q-card" style="text-align:center; padding:28px 24px;">
            <div style="font-size:2.5rem; margin-bottom:8px;">🎯</div>
            <span class="exam-year-pill" style="margin-bottom:10px;">پایان سوالات واژگان کنکور ${toFa(year)}</span>
            <h2 style="font-size:1.32rem; font-weight:800; margin-bottom:8px;">
              همهٔ ${toFa(total)} سوال کنکور ${toFa(year)} را پاسخ دادید!
            </h2>
            <p style="font-size:0.88rem; color:var(--text-secondary); max-width:540px; margin:0 auto 20px; line-height:1.85;">
              اکنون به اختیار خودتان انتخاب کنید: می‌توانید <strong>این سال تیک بخورد</strong> (و هر زمان بعداً خواستید باز هم دوباره تستش را بزنید) یا همین الان <strong>دوباره سوالات این سال را بزنید</strong>.
            </p>

            <div class="result-metrics" style="justify-content:center; margin-bottom:8px;">
              <div class="metric-pill">
                <div class="val" style="color:var(--apple-green);">${toFa(correctCount)}</div>
                <div class="lbl">پاسخ صحیح</div>
              </div>
              <div class="metric-pill">
                <div class="val" style="color:var(--apple-red);">${toFa(wrongCount)}</div>
                <div class="lbl">پاسخ نادرست</div>
              </div>
              <div class="metric-pill">
                <div class="val" style="color:var(--apple-blue);">${toFa(pct)}٪</div>
                <div class="lbl">درصد کل</div>
              </div>
            </div>

            <div class="quiz-choice-actions">
              <button type="button" class="quiz-choice-btn-check" id="checkOffQuizYearBtn">
                <span>✅ تیک خوردن کنکور ${toFa(year)}</span>
                <span style="font-size:0.75rem; font-weight:600; opacity:0.92;">ثبت تکمیل در فهرست سال‌ها (با امکان تست مجدد در آینده)</span>
              </button>
              <button type="button" class="quiz-choice-btn-retry" id="retakeQuizYearNowBtn">
                <span>🔄 زدنِ دوبارهٔ سوالات همین سال</span>
                <span style="font-size:0.75rem; font-weight:600; color:var(--text-secondary);">شروع دوبارهٔ تست‌های کنکور ${toFa(year)} از سوال اول</span>
              </button>
            </div>

            <div style="margin-top:14px;">
              <button type="button" class="cta-link" style="font-size:0.82rem;" id="reviewFinishedQuizBtn">
                👁️ مرور تک‌به‌تک پاسخ‌های همین نوبت
              </button>
            </div>
          </div>

          ${wrongEntries.length > 0 ? `
            <div style="margin-top:22px;">
              <h3 style="font-size:1.02rem; font-weight:800; margin-bottom:12px;">
                📌 واژگانی که در این دور اشتباه زدید (${toFa(wrongEntries.length)} واژه):
              </h3>
              <div style="display:flex; flex-direction:column; gap:10px;">
                ${wrongEntries.map(({ word }) => {
                  const inBox = isWordInLeitnerBox(word.id);
                  const firstEx = Array.isArray(word.examples) && word.examples[0] ? word.examples[0] : null;
                  return `
                    <div class="q-card" style="padding:14px 18px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                      <div style="flex:1; min-width:220px;">
                        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                          <span class="ltr" style="font-size:1.05rem; font-weight:800;">${escapeHtml(word.word)}</span>
                          <button class="speak-btn" data-speak="${escapeHtml(word.word)}">🔊</button>
                          <span style="font-size:0.9rem; font-weight:750; color:var(--apple-blue);">← ${escapeHtml(word.meaningFa)}</span>
                        </div>
                        ${firstEx ? `<div class="ltr" style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">${highlightTargetWord(firstEx.en, word.word)}</div>` : ''}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        ${!inBox ? `<button class="apple-btn-secondary" style="padding:6px 12px; font-size:0.76rem;" data-quick-leitner="${escapeHtml(word.id)}::dontknow">📥 افزودن به لایتنر</button>` : `<span style="font-size:0.75rem; color:var(--text-tertiary);">در لایتنر ثبت‌شده</span>`}
                        <button class="icon-circle-btn" style="width:32px; height:32px;" data-open-word="${escapeHtml(word.id)}" title="جزئیات واژه">↗</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : `
            <div class="q-card" style="margin-top:18px; text-align:center; padding:18px; border-color:rgba(52,199,89,0.4);">
              <span style="color:var(--apple-green); font-weight:800;">🌟 فوق‌العاده! به تمام سوالات کنکور ${toFa(year)} بدون حتی یک غلط پاسخ دادید.</span>
            </div>
          `}
        </div>
      `;
    }

    // ONE-BY-ONE QUESTION VIEW
    if (session.currentIndex < 0 || session.currentIndex >= total) {
      session.currentIndex = 0;
    }
    const idx = session.currentIndex;
    const qEntry = session.items[idx];
    const target = vocabByWord.get(qEntry.wordId.toLowerCase()) || expectedWords[0];
    const chosenOpt = answers[qEntry.wordId] || null;
    const isAnswered = Boolean(chosenOpt);
    const isCorrect = isAnswered && chosenOpt === qEntry.correctOpt;
    const allAnswered = answeredCount === total;
    const qAppsList = Array.isArray(target.appearances) ? target.appearances : [];
    const yearApp = qAppsList.find((ap) => ap.year === year && findSection(ap.year, ap.sectionId))
      || qAppsList.find((ap) => ap.year === year)
      || qAppsList.find((ap) => findSection(ap.year, ap.sectionId))
      || qAppsList[0]
      || null;
    const yearAppSec = yearApp ? findSection(yearApp.year, yearApp.sectionId) : null;
    const lRec = getWordLeitnerRecord(target.id);
    const progressBarPct = Math.round((answeredCount / total) * 100);

    const choicesObjs = qEntry.optionIds.map((oid) => vocabByWord.get(String(oid).toLowerCase())).filter(Boolean);
    const nextQ1 = session.items[idx + 1] ? vocabByWord.get(String(session.items[idx + 1].wordId).toLowerCase()) : null;
    const nextQ2 = session.items[idx + 2] ? vocabByWord.get(String(session.items[idx + 2].wordId).toLowerCase()) : null;
    preloadImagesIdle([nextQ1 && nextQ1.imageUrl, nextQ2 && nextQ2.imageUrl]);

    return `
      <div class="quiz-session-wrap">
        <div class="workspace-bar" style="position:static; margin-bottom:12px; border-radius:16px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <button type="button" class="back-btn" id="backToQuizYearsBtn">→ فهرست سال‌ها</button>
            <span class="exam-year-pill">کنکور ${toFa(year)}</span>
            ${isAlreadyChecked ? `<span class="quiz-check-badge">✅ تیک‌خورده</span>` : ''}
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            ${allAnswered ? `<button type="button" class="apple-btn-primary" style="padding:5px 12px; font-size:0.77rem; background:var(--apple-green);" data-open-qsummary="1">🏁 پایان و نتیجه</button>` : ''}
            ${answeredCount > 0 ? `<button type="button" class="apple-btn-secondary" style="padding:5px 10px; font-size:0.75rem;" id="restartMidSessionBtn" title="پاک کردن پاسخ‌های فعلی و شروع دوباره از سوال ۱">↺ از اول</button>` : ''}
          </div>
        </div>

        <div style="margin-bottom:14px;">
          <div class="quiz-progress-track" style="margin-bottom:8px;">
            <div class="quiz-progress-fill ${allAnswered ? 'done' : ''}" style="width:${progressBarPct}%;"></div>
          </div>
          <div class="quiz-qdots-strip">
            ${session.items.map((it, i) => {
              const a = answers[it.wordId];
              let dCls = 'quiz-qdot';
              if (i === idx) dCls += ' current';
              if (a) dCls += (a === it.correctOpt ? ' ans-ok' : ' ans-bad');
              return `<button type="button" class="${dCls}" data-qjump-idx="${i}">${toFa(i + 1)}</button>`;
            }).join('')}
          </div>
        </div>

        <div class="q-card ${isAnswered ? (isCorrect ? 'state-correct' : 'state-wrong') : ''}">
          <div class="q-top-bar">
            <span class="q-num-badge">
              <span class="q-num-circle">${toFa(idx + 1)}</span>
              <span>واژهٔ کنکور ${toFa(year)}${yearApp && yearApp.qNum ? ` · سوال ${toFa(yearApp.qNum)}` : ''}</span>
            </span>
            <div style="display:flex; align-items:center; gap:8px;">
              ${isAnswered
                ? (isCorrect
                  ? `<span style="color:var(--apple-green); font-size:0.8rem; font-weight:800;">✓ پاسخ صحیح</span>`
                  : `<span style="color:var(--apple-red); font-size:0.8rem; font-weight:800;">✗ پاسخ صحیح: گزینهٔ ${toFa(qEntry.correctOpt)}</span>`)
                : `<span style="font-size:0.76rem; color:var(--text-tertiary);">${toFa(total - answeredCount)} سوال باقی‌مانده</span>`}
              <button type="button" class="icon-circle-btn" style="width:30px; height:30px;" data-open-word="${escapeHtml(target.id)}" title="مشاهده کارت کامل واژه">↗</button>
            </div>
          </div>

          <div class="quiz-hero-grid">
            <div class="quiz-square-frame">
              ${renderSquareGlassImage(target.imageUrl, target.word, '', true, target.id)}
            </div>
            <div>
              <div class="ltr" style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                <span style="font-size:1.75rem; font-weight:800;">${escapeHtml(target.word)}</span>
                <span style="font-size:0.86rem; color:var(--text-tertiary); font-weight:650;">${escapeHtml(target.pos || '')}</span>
                <button type="button" class="speak-btn" data-speak="${escapeHtml(target.word)}" title="تلفظ صوتی">🔊</button>
              </div>
              <div style="font-size:0.88rem; color:var(--text-secondary); margin-top:6px; line-height:1.7;">
                کدام گزینه معنای دقیق واژهٔ <strong class="ltr">${escapeHtml(target.word)}</strong> است؟
              </div>
              ${yearApp && yearApp.role ? `
                <div style="margin-top:8px;">
                  <span style="font-size:0.73rem; padding:3px 9px; border-radius:99px; background:var(--bg-secondary); color:var(--text-secondary); font-weight:650;">
                    نقش در کنکور ${toFa(year)}: ${escapeHtml(yearApp.role)}
                  </span>
                </div>
              ` : ''}
            </div>
          </div>

          <div class="options-list" style="direction:rtl;">
            ${choicesObjs.map((c, optIdx) => {
              const num = optIdx + 1;
              let cls = 'opt-btn';
              if (isAnswered) {
                if (num === qEntry.correctOpt) cls += ' review-correct';
                else if (num === chosenOpt) cls += ' review-wrong';
              }
              return `
                <button type="button" class="${cls}" style="direction:rtl; text-align:right; font-family:var(--font-fa);" data-yquiz-opt="${num}" ${isAnswered ? 'disabled' : ''}>
                  <span class="opt-left" style="flex-direction:row; align-items:center;">
                    <span class="opt-index">${toFa(num)}</span>
                    <span style="font-weight:650;">${escapeHtml(c.meaningFa)}</span>
                  </span>
                </button>
              `;
            }).join('')}
          </div>

          ${isAnswered ? `
            <div class="explanation-box">
              <div class="ltr" style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:8px;">
                <strong>Definition:</strong> ${escapeHtml(target.defEn)}
              </div>
              ${renderWordExamplesHtml(target)}
              ${yearApp && yearApp.snippet ? `
                <div style="background:var(--bg-secondary); border-radius:11px; padding:10px 13px; margin-top:10px;">
                  <div style="font-size:0.74rem; font-weight:750; color:var(--apple-indigo); margin-bottom:3px;">${yearAppSec ? `متن کنکور ارشد علوم شناختی ${toFa(yearApp.year)}` : `متن زبان عمومی کنکور ارشد ${toFa(yearApp.year)}`}${yearApp.qNum ? ` (سوال ${toFa(yearApp.qNum)})` : ''}:</div>
                  <div class="ltr" style="font-size:0.8rem; line-height:1.5;">${escapeHtml(yearApp.snippet)}</div>
                </div>
              ` : ''}
              ${!isWordInLeitnerBox(target.id) ? `
                <div style="margin-top:10px;">
                  <button type="button" class="apple-btn-secondary" style="padding:6px 12px; font-size:0.77rem;" data-quick-leitner="${escapeHtml(target.id)}::dontknow">
                    📥 بلد نبودم — افزودن به جعبه لایتنر
                  </button>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>

        <div class="quiz-floating-dock" role="navigation" aria-label="ناوبری سوالات چهارگزینه‌ای">
          <button type="button" class="qdock-btn prev" id="prevYQuizBtn" ${idx === 0 ? 'disabled' : ''}>
            → قبلی
          </button>

          <div class="qdock-center">
            <span class="qdock-counter">سوال ${toFa(idx + 1)} از ${toFa(total)}</span>
            <span class="qdock-sub">
              <span style="color:var(--apple-green);">✓ ${toFa(correctCount)}</span>
              <span>·</span>
              <span style="color:var(--apple-red);">✗ ${toFa(wrongCount)}</span>
            </span>
          </div>

          ${allAnswered && idx === total - 1 ? `
            <button type="button" class="qdock-btn finish-ready" id="openQuizSummaryBtn" data-open-qsummary="1">
              نتیجه 🏁
            </button>
          ` : idx < total - 1 ? `
            <button type="button" class="qdock-btn ${isAnswered ? 'next-ready' : 'next-idle'}" id="nextYQuizBtn">
              بعدی ←
            </button>
          ` : `
            <button type="button" class="qdock-btn next-ready" id="jumpUnansweredYQuizBtn">
              بی‌پاسخ (${toFa(total - answeredCount)}) ←
            </button>
          `}
        </div>
      </div>
    `;
  }

  function bindVocabEvents() {
    document.querySelectorAll('[data-vmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        view.vocabMode = btn.dataset.vmode;
        view.vocabVisibleCount = VOCAB_BROWSE_BATCH_SIZE;
        view.leitnerStudying = false;
        view.leitnerSession = null;
        view.leitnerRevealed = false;
        pushRoute(false);
        render();
      });
    });

    document.querySelectorAll('[data-vyear]').forEach((btn) => {
      btn.addEventListener('click', () => {
        view.vocabYearFilter = btn.dataset.vyear;
        view.vocabVisibleCount = VOCAB_BROWSE_BATCH_SIZE;
        view.leitnerSubTab = 'auto';
        view.leitnerNewCursor = 0;
        view.leitnerStudying = false;
        view.leitnerSession = null;
        view.leitnerRevealed = false;
        pushRoute(false);
        render();
      });
    });

    document.querySelectorAll('[data-vdomain]').forEach((btn) => {
      btn.addEventListener('click', () => {
        view.vocabDomainFilter = btn.dataset.vdomain;
        view.vocabVisibleCount = VOCAB_BROWSE_BATCH_SIZE;
        view.leitnerNewCursor = 0;
        view.leitnerStudying = false;
        view.leitnerSession = null;
        view.leitnerRevealed = false;
        pushRoute(false);
        render();
      });
    });

    document.querySelectorAll('[data-start-leitner-domain]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const domKey = btn.dataset.startLeitnerDomain || 'all';
        startLeitnerDirectSession(domKey, 'combined');
        render();
      });
    });

    document.querySelectorAll('[data-lpipeline]').forEach((box) => {
      box.addEventListener('click', () => {
        const act = box.dataset.lpipeline;
        const pool = getVocabPoolForDomain(view.vocabYearFilter, 'all', '');
        const now = Date.now();
        if (act === 'due') {
          const hasDue = pool.some((w) => isWordDueNow(w.id, now));
          if (hasDue) {
            startLeitnerDirectSession('all', 'due');
            render();
          }
        } else if (act === 'new') {
          const hasNew = pool.some((w) => !getWordLeitnerRecord(w.id));
          if (hasNew) {
            startLeitnerDirectSession('all', 'new');
            render();
          }
        } else if (act === 'schedule') {
          view.leitnerSubTab = 'schedule';
          render();
          const tabsEl = document.getElementById('leitnerListsTabs');
          if (tabsEl) tabsEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });

    document.querySelectorAll('[data-lsub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        view.leitnerSubTab = btn.dataset.lsub;
        render();
      });
    });

    // Global keyboard navigation for Leitner study mode (zero-jump in-place updates)
    if (!window._leitnerKeydownBound) {
      window._leitnerKeydownBound = true;
      window.addEventListener('keydown', (e) => {
        if (e.defaultPrevented || view.modalType) return;
        if (view.tab !== 'vocab' || view.vocabMode !== 'leitner' || !view.leitnerStudying) return;
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
        if (e.code === 'Space') {
          e.preventDefault();
          const session = view.leitnerSession;
          if (session && session.cursor < session.wordIds.length) {
            view.leitnerRevealed = !view.leitnerRevealed;
            updateLeitnerStudyInPlace(false);
          }
        } else if (e.key === 'Escape') {
          e.preventDefault();
          view.leitnerStudying = false;
          view.leitnerRevealed = false;
          view.leitnerSession = null;
          render();
        } else if (e.key === '1') {
          if (view.leitnerRevealed) {
            const noBtn = document.querySelector('#leitnerFloatingDock .no-btn');
            if (noBtn) noBtn.click();
          }
        } else if (e.key === '2') {
          if (view.leitnerRevealed) {
            const yesBtn = document.querySelector('#leitnerFloatingDock .yes-btn');
            if (yesBtn) yesBtn.click();
          }
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          leitnerGoPrev();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          leitnerGoNext();
        }
      });
    }

    const searchInp = document.getElementById('vocabSearchInput');
    if (searchInp) {
      searchInp.addEventListener('input', (e) => {
        view.vocabSearch = e.target.value;
        view.vocabVisibleCount = VOCAB_BROWSE_BATCH_SIZE;
        const filteredNow = getFilteredVocab();
        const mount = document.getElementById('vocabBrowseMount');
        if (mount) {
          mount.innerHTML = renderVocabBrowseSection(filteredNow);
          syncLoadedGlassMedia(mount);
          setupVocabInfiniteScroll(filteredNow);
          const browseTabBtn = document.querySelector('[data-vmode="browse"]');
          if (browseTabBtn) {
            browseTabBtn.textContent = `🖼️ مشاهدهٔ یکجای همهٔ کلمات (${toFa(filteredNow.length)})`;
          }
        } else {
          const pos = e.target.selectionStart;
          render();
          const again = document.getElementById('vocabSearchInput');
          if (again) { again.focus(); again.setSelectionRange(pos, pos); }
        }
      });
    }

    if (view.tab === 'vocab' && view.vocabMode === 'browse' && !view.leitnerStudying) {
      setupVocabInfiniteScroll(getFilteredVocab());
    }

    document.querySelectorAll('[data-quick-leitner]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const [wid, act] = btn.dataset.quickLeitner.split('::');
        handleInitialEncounter(wid, act === 'know');
        render();
      });
    });
    document.querySelectorAll('[data-reset-leitner]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const wid = btn.dataset.resetLeitner;
        delete userState.leitner[wid];
        markEntityDeleted(`leitner:${wid}`);
        saveState();
        render();
      });
    });

    // Year-by-Year 4-Choice Vocabulary Quiz Events
    document.querySelectorAll('[data-open-qyear]').forEach((card) => {
      card.addEventListener('click', () => {
        const yr = Number(card.dataset.openQyear);
        if (!userState.vocabYearQuiz.sessions[yr]) {
          const wasChecked = Boolean(userState.vocabYearQuiz.completed[yr] && userState.vocabYearQuiz.completed[yr].checked);
          createYearQuizSession(yr, wasChecked);
        }
        view.tab = 'quiz';
        view.quizYear = yr;
        pushRoute(true);
        render();
      });
    });

    document.querySelectorAll('[data-uncheck-qyear]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const yr = Number(btn.dataset.uncheckQyear);
        delete userState.vocabYearQuiz.completed[yr];
        markEntityDeleted(`qcomp:${yr}`);
        saveState();
        render();
      });
    });

    const backQuizYearsBtn = document.getElementById('backToQuizYearsBtn');
    if (backQuizYearsBtn) {
      backQuizYearsBtn.addEventListener('click', () => {
        navigateSmartBack(() => {
          view.quizYear = null;
        });
      });
    }

    const restartMidBtn = document.getElementById('restartMidSessionBtn');
    if (restartMidBtn && view.quizYear) {
      restartMidBtn.addEventListener('click', () => {
        createYearQuizSession(view.quizYear, true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      });
    }

    document.querySelectorAll('[data-qjump-idx]').forEach((dot) => {
      dot.addEventListener('click', () => {
        const sess = userState.vocabYearQuiz.sessions[view.quizYear];
        if (!sess) return;
        sess.currentIndex = Number(dot.dataset.qjumpIdx);
        markEntityUpdated(`qsess:${view.quizYear}`);
        saveState();
        render();
      });
    });

    document.querySelectorAll('[data-yquiz-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sess = userState.vocabYearQuiz.sessions[view.quizYear];
        if (!sess) return;
        const curItem = sess.items[sess.currentIndex];
        if (!curItem || sess.answers[curItem.wordId]) return;
        sess.answers[curItem.wordId] = Number(btn.dataset.yquizOpt);
        markEntityUpdated(`qsess:${view.quizYear}`);
        saveState();
        render();
      });
    });

    const prevYBtn = document.getElementById('prevYQuizBtn');
    if (prevYBtn) {
      prevYBtn.addEventListener('click', () => {
        const sess = userState.vocabYearQuiz.sessions[view.quizYear];
        if (!sess || sess.currentIndex <= 0) return;
        sess.currentIndex--;
        markEntityUpdated(`qsess:${view.quizYear}`);
        saveState();
        render();
      });
    }

    const nextYBtn = document.getElementById('nextYQuizBtn');
    if (nextYBtn) {
      nextYBtn.addEventListener('click', () => {
        const sess = userState.vocabYearQuiz.sessions[view.quizYear];
        if (!sess || sess.currentIndex >= sess.items.length - 1) return;
        sess.currentIndex++;
        markEntityUpdated(`qsess:${view.quizYear}`);
        saveState();
        render();
      });
    }

    const jumpUnansBtn = document.getElementById('jumpUnansweredYQuizBtn');
    if (jumpUnansBtn) {
      jumpUnansBtn.addEventListener('click', () => {
        const sess = userState.vocabYearQuiz.sessions[view.quizYear];
        if (!sess) return;
        const firstUnans = sess.items.findIndex((it) => !sess.answers[it.wordId]);
        if (firstUnans >= 0) {
          sess.currentIndex = firstUnans;
          markEntityUpdated(`qsess:${view.quizYear}`);
          saveState();
          render();
        }
      });
    }

    document.querySelectorAll('[data-open-qsummary]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sess = userState.vocabYearQuiz.sessions[view.quizYear];
        if (!sess) return;
        sess.finishedScreen = true;
        markEntityUpdated(`qsess:${view.quizYear}`);
        saveState();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      });
    });

    const checkOffBtn = document.getElementById('checkOffQuizYearBtn');
    if (checkOffBtn && view.quizYear) {
      checkOffBtn.addEventListener('click', () => {
        const yr = Number(view.quizYear);
        const sess = userState.vocabYearQuiz.sessions[yr];
        if (sess) {
          let correct = 0, wrong = 0;
          for (const it of sess.items) {
            const a = sess.answers[it.wordId];
            if (a === it.correctOpt) correct++;
            else if (a) wrong++;
          }
          const total = sess.items.length;
          const pct = total ? Math.round((correct / total) * 100) : 0;
          const now = Date.now();
          userState.vocabYearQuiz.completed[yr] = {
            checked: true,
            correct,
            wrong,
            total,
            pct,
            completedAt: new Date(now).toISOString(),
          };
          markEntityUpdated(`qcomp:${yr}`, now);
          delete userState.vocabYearQuiz.sessions[yr];
          markEntityDeleted(`qsess:${yr}`, now);
          saveState({ immediateCloud: true });
        }
        view.quizYear = null;
        pushRoute(true);
        render();
      });
    }

    const retakeNowBtn = document.getElementById('retakeQuizYearNowBtn');
    if (retakeNowBtn && view.quizYear) {
      retakeNowBtn.addEventListener('click', () => {
        createYearQuizSession(view.quizYear, true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      });
    }

    const reviewFinishedBtn = document.getElementById('reviewFinishedQuizBtn');
    if (reviewFinishedBtn && view.quizYear) {
      reviewFinishedBtn.addEventListener('click', () => {
        const sess = userState.vocabYearQuiz.sessions[view.quizYear];
        if (!sess) return;
        sess.finishedScreen = false;
        sess.currentIndex = 0;
        markEntityUpdated(`qsess:${view.quizYear}`);
        saveState();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      });
    }
  }

  // ==========================================================================
  // 3. GRAMMAR & STRATEGY WORKSPACE (Clean Cards + Topic Page + Step-by-Step Course + Concept Modals)
  // ==========================================================================
  function renderTipsWorkspace() {
    if (view.tipsMode === 'topic' && view.activeTipId) {
      const tip = tipById.get(view.activeTipId);
      if (tip) return renderDedicatedTopicPage(tip);
    }

    const allTips = getTips().slice().sort((a, b) => (a.stepOrder || 99) - (b.stepOrder || 99));
    const allConcepts = getConcepts();
    const completedCount = allTips.filter((t) => userState.completedTips[t.id]).length;

    const topModeSwitcher = `
      <section class="hero-banner">
        <div>
          <div class="hero-eyebrow">📐 آموزش سادهٔ مفاهیم + تست جزء‌به‌جزء و جامع کنکورهای ۹۳ تا ۱۴۰۵</div>
          <h1 class="hero-title">گرامر، تکنیک‌های ریدینگ و استراتژی تست‌زنی</h1>
          <p class="hero-desc">
            می‌توانید مباحث را در <strong>«مسیر آموزشی پله‌به‌پله (درس‌به‌درس)»</strong> از پایه تا پیشرفته دنبال کنید، یا در <strong>«نمای همهٔ مباحث»</strong> مستقیماً روی هر کارت کلیک کرده و وارد درسنامه، زیرمفاهیم، تست‌های تفکیکی و گرامرهای مرتبط آن شوید.
          </p>
        </div>
        <div class="hero-stats-row">
          <div class="mini-stat-card">
            <div class="mini-stat-value" style="color:var(--apple-blue)">${toFa(completedCount)}/${toFa(allTips.length)}</div>
            <div class="mini-stat-label">درس‌های خوانده‌شده</div>
          </div>
          <div class="mini-stat-card">
            <div class="mini-stat-value" style="color:var(--apple-indigo)">${toFa(allConcepts.length || 30)}</div>
            <div class="mini-stat-label">مفهوم پایه به زبان ساده</div>
          </div>
          <div class="mini-stat-card">
            <div class="mini-stat-value">۱۳ دوره</div>
            <div class="mini-stat-label">مبنای آمار تکرار</div>
          </div>
        </div>
      </section>

      <div class="toolbar-row">
        <div class="pill-tabs">
          <button class="pill-tab ${view.tipsMode === 'browse' ? 'active' : ''}" data-tmode="browse">🗂️ مشاهدهٔ همهٔ مباحث (${toFa(allTips.length)})</button>
          <button class="pill-tab ${view.tipsMode === 'course' ? 'active' : ''}" data-tmode="course">🎓 مسیر درس‌به‌درس و پله‌به‌پله</button>
          <button class="pill-tab ${view.tipsMode === 'concepts' ? 'active' : ''}" data-tmode="concepts">💡 فرهنگ مفاهیم پایه (${toFa(allConcepts.length)})</button>
        </div>
      </div>
    `;

    if (view.tipsMode === 'course') {
      return `<div class="view-fade">${topModeSwitcher}${renderStepByStepCourse(allTips)}</div>`;
    }
    if (view.tipsMode === 'concepts') {
      return `<div class="view-fade">${topModeSwitcher}${renderConceptsCatalog(allConcepts)}</div>`;
    }
    return `<div class="view-fade">${topModeSwitcher}${renderCleanTipsCatalog(allTips)}</div>`;
  }

  // Clean, Clutter-Free Compact Cards Grid
  function renderCleanTipsCatalog(allTips) {
    const q = view.tipsSearch.trim().toLowerCase();
    const filtered = allTips.filter((t) => {
      if (view.tipsCategory !== 'all' && t.category !== view.tipsCategory) return false;
      if (q) {
        const hay = `${t.titleFa} ${t.teaserFa || ''} ${t.simpleIntroFa || ''} ${t.summaryFa || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return `
      <div class="toolbar-row" style="margin-top:-6px;">
        <div class="pill-tabs">
          <button class="pill-tab ${view.tipsCategory === 'all' ? 'active' : ''}" data-tcat="all">همه</button>
          <button class="pill-tab ${view.tipsCategory === 'grammar' ? 'active' : ''}" data-tcat="grammar">📐 گرامر کلوز تست</button>
          <button class="pill-tab ${view.tipsCategory === 'reading' ? 'active' : ''}" data-tcat="reading">📖 تکنیک‌های پسیج</button>
          <button class="pill-tab ${view.tipsCategory === 'morphology' ? 'active' : ''}" data-tcat="morphology">🔤 ریشه‌شناسی واژگان</button>
          <button class="pill-tab ${view.tipsCategory === 'strategy' ? 'active' : ''}" data-tcat="strategy">🎯 مدیریت جلسه و نمره منفی</button>
        </div>

        <div class="search-input-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="text" id="tipsSearchInput" class="apple-input" placeholder="جستجوی مبحث گرامری یا تکنیک..." value="${escapeHtml(view.tipsSearch)}" />
        </div>
      </div>

      <div class="tips-compact-grid">
        ${filtered.map(renderCompactTipCard).join('')}
      </div>
    `;
  }

  function renderCompactTipCard(tip) {
    const isDone = Boolean(userState.completedTips[tip.id]);
    const subCnt = Array.isArray(tip.subConcepts) ? tip.subConcepts.length : 0;
    const subTestsCnt = Array.isArray(tip.subConcepts)
      ? tip.subConcepts.reduce((s, sc) => s + ((sc.tests && sc.tests.length) || 0), 0)
      : 0;
    const compTestsCnt = Array.isArray(tip.comprehensiveTests)
      ? tip.comprehensiveTests.length
      : (tip.konkoorExample ? 1 : 0);
    const totalTests = subTestsCnt + compTestsCnt;
    const tierColor = tip.importanceTier === 'critical' ? 'var(--apple-red)' : tip.importanceTier === 'high' ? 'var(--apple-orange)' : 'var(--apple-blue)';
    const teaser = tip.teaserFa || tip.summaryFa || '';

    return `
      <article class="tip-compact-card" data-open-topic="${escapeHtml(tip.id)}">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
            <span class="unit-type-tag vocabulary">${escapeHtml(tip.categoryLabelFa)}</span>
            ${isDone
              ? `<span style="font-size:0.75rem; font-weight:750; color:var(--apple-green);">✓ مطالعه‌شده</span>`
              : `<span style="font-size:0.74rem; font-weight:750; color:${tierColor};">${escapeHtml(tip.importanceLabelFa)}</span>`}
          </div>
          <h3 class="tip-compact-title">${escapeHtml(tip.titleFa)}</h3>
          <p class="tip-compact-teaser" style="margin-top:6px;">${escapeHtml(teaser.replace(/\*\*|\[\[|\]\]/g, ''))}</p>
        </div>

        <div class="tip-compact-footer">
          <span>🔥 ${escapeHtml(tip.frequencyTextFa)}</span>
          <span>${subCnt > 0 ? `${toFa(subCnt)} زیرمفهوم · ` : ''}${toFa(totalTests)} تست</span>
          <span class="cta-link">ورود ←</span>
        </div>
      </article>
    `;
  }

  // Catalog of all 30 Plain-Language Foundational Concepts
  function renderConceptsCatalog(concepts) {
    if (!concepts.length) {
      return `<div style="text-align:center; padding:48px; color:var(--text-secondary);">در حال بارگذاری فرهنگ مفاهیم پایه...</div>`;
    }
    return `
      <div class="tips-compact-grid">
        ${concepts.map((c) => `
          <article class="tip-compact-card" data-open-concept="${escapeHtml(c.id)}">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
                <span class="unit-type-tag passage">💡 مفهوم پایه</span>
                <span class="ltr" style="font-size:0.75rem; color:var(--text-tertiary); font-weight:600;">${escapeHtml(c.termEn)}</span>
              </div>
              <h3 class="tip-compact-title">${escapeHtml(c.termFa)}</h3>
              <p class="tip-compact-teaser" style="margin-top:6px;">${escapeHtml(c.shortDefFa)}</p>
            </div>
            <div class="tip-compact-footer">
              <span>توضیح به زبان ساده + مثال</span>
              <span class="cta-link">مشاهده و تست ←</span>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  // Step-by-Step Guided Course View
  function renderStepByStepCourse(allTips) {
    if (!allTips.length) return '';
    const currentIdx = Math.max(0, Math.min(allTips.length - 1, (view.courseStepOrder || 1) - 1));
    const currentTip = allTips[currentIdx];

    // Group lessons by chapter
    const chaptersMap = new Map();
    for (const t of allTips) {
      const chNum = t.chapterNum || 1;
      if (!chaptersMap.has(chNum)) {
        chaptersMap.set(chNum, { num: chNum, title: t.chapterTitleFa || `فصل ${toFa(chNum)}`, items: [] });
      }
      chaptersMap.get(chNum).items.push(t);
    }

    const prevTip = currentIdx > 0 ? allTips[currentIdx - 1] : null;
    const nextTip = currentIdx + 1 < allTips.length ? allTips[currentIdx + 1] : null;
    const isCompleted = Boolean(userState.completedTips[currentTip.id]);

    return `
      <div class="course-layout">
        <aside class="course-sidebar">
          <div style="font-size:0.86rem; font-weight:800; margin-bottom:10px; padding:0 6px;">
            🎓 سرفصل‌های مسیر آموزشی (${toFa(currentIdx + 1)} از ${toFa(allTips.length)})
          </div>
          ${Array.from(chaptersMap.values()).map((ch) => `
            <div class="course-chapter-group">
              <div class="course-chapter-title">${escapeHtml(ch.title)}</div>
              ${ch.items.map((item) => {
                const ord = item.stepOrder || (allTips.indexOf(item) + 1);
                const done = Boolean(userState.completedTips[item.id]);
                const active = item.id === currentTip.id;
                return `
                  <button class="course-step-item ${active ? 'active' : ''} ${done ? 'done' : ''}" data-course-step="${ord}">
                    <span class="step-bullet">${done ? '✓' : toFa(ord)}</span>
                    <span style="line-height:1.4;">${escapeHtml(item.titleFa.split('(')[0].trim())}</span>
                  </button>
                `;
              }).join('')}
            </div>
          `).join('')}
        </aside>

        <div style="display:flex; flex-direction:column; gap:18px;">
          ${renderLessonBodyContent(currentTip)}

          <div class="lesson-section-card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <div>
              ${prevTip ? `<button class="apple-btn-secondary" data-course-step="${prevTip.stepOrder || currentIdx}">→ درس قبلی</button>` : '<span></span>'}
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button class="apple-btn-secondary" data-toggle-tip-done="${escapeHtml(currentTip.id)}" style="${isCompleted ? 'color:var(--apple-green);' : ''}">
                ${isCompleted ? '✓ در فهرست مطالعه‌شده‌ها ثبت شد' : 'ثبت به‌عنوان مطالعه‌شده'}
              </button>
              ${nextTip ? `
                <button class="apple-btn-primary" data-complete-and-next="${escapeHtml(currentTip.id)}::${nextTip.stepOrder || (currentIdx + 2)}">
                  یاد گرفتم · درس بعدی (${toFa(currentIdx + 2)} از ${toFa(allTips.length)}) ←
                </button>
              ` : `
                <button class="apple-btn-primary" data-toggle-tip-done="${escapeHtml(currentTip.id)}" style="background:var(--apple-green);">
                  🏆 تکمیل دورهٔ جامع گرامر و تست‌زنی!
                </button>
              `}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Dedicated Topic Page (#/tips/topic/{id})
  function renderDedicatedTopicPage(tip) {
    const isDone = Boolean(userState.completedTips[tip.id]);
    return `
      <div class="view-fade lesson-container">
        <div class="breadcrumb-bar" style="flex-wrap:wrap; margin-bottom:0;">
          <button class="back-btn" id="backFromTopicBtn">→ بازگشت به مباحث گرامر و تست‌زنی</button>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${tip.stepOrder ? `
              <button class="apple-btn-secondary" data-jump-course-step="${tip.stepOrder}">
                🎓 ادامه در مسیر پله‌به‌پله (درس ${toFa(tip.stepOrder)})
              </button>
            ` : ''}
            <button class="apple-btn-primary" data-toggle-tip-done="${escapeHtml(tip.id)}" style="${isDone ? 'background:var(--apple-green);' : ''}">
              ${isDone ? '✓ مطالعه‌شده' : '✓ ثبت یادگیری این مبحث'}
            </button>
          </div>
        </div>

        ${renderLessonBodyContent(tip)}
      </div>
    `;
  }

  // Shared Rich Lesson Content Renderer (Used in BOTH Dedicated Page & Step-by-Step Course!)
  function renderLessonBodyContent(tip) {
    const badgeColor = tip.importanceTier === 'critical' ? 'var(--apple-red)' : tip.importanceTier === 'high' ? 'var(--apple-orange)' : 'var(--apple-blue)';
    const introText = tip.simpleIntroFa || tip.summaryFa || '';

    // Concept pills strip
    const linkedConcepts = (tip.conceptIds || [])
      .map((cid) => conceptById.get(cid))
      .filter(Boolean);

    const conceptsStripHtml = linkedConcepts.length ? `
      <div class="concepts-strip" style="margin-top:16px;">
        <span style="font-size:0.78rem; font-weight:750; color:var(--text-secondary);">💡 مفاهیم پایهٔ این درس (برای توضیح به زبان ساده کلیک کنید):</span>
        ${linkedConcepts.map((c) => `
          <button type="button" class="concept-pill-btn" data-open-concept="${escapeHtml(c.id)}">
            <span>${escapeHtml(c.termFa)}</span>
            <span style="opacity:0.7;">ⓘ</span>
          </button>
        `).join('')}
      </div>
    ` : '';

    // Granular Sub-Concepts + Separate Tests per Sub-Concept
    const subConcepts = Array.isArray(tip.subConcepts) ? tip.subConcepts : [];
    const subConceptsHtml = subConcepts.length ? `
      <div>
        <h3 style="font-size:1.12rem; font-weight:800; margin-bottom:12px;">
          🧩 آموزش جزء‌به‌جزء زیرمفاهیم (هر مفهوم به همراه تست مجزای خودش)
        </h3>
        <div style="display:flex; flex-direction:column; gap:16px;">
          ${subConcepts.map((sc, idx) => `
            <div class="subconcept-card">
              <div class="subconcept-header">
                <h4 class="subconcept-title">${escapeHtml(sc.titleFa)}</h4>
                <span class="sec-chip">بخش ${toFa(idx + 1)} از ${toFa(subConcepts.length)}</span>
              </div>
              <div style="font-size:0.91rem; line-height:1.9; color:var(--text-primary);">
                ${formatExplanationFa(sc.explainFa)}
              </div>
              ${sc.formulaEn ? `<pre class="formula-box" style="white-space:pre-wrap;">${escapeHtml(sc.formulaEn)}</pre>` : ''}
              ${Array.isArray(sc.tests) && sc.tests.length ? `
                <div style="display:flex; flex-direction:column; gap:10px; margin-top:4px;">
                  <div style="font-size:0.79rem; font-weight:750; color:var(--apple-blue);">
                    ✍️ تست تمرینی ویژهٔ همین زیرمفهوم:
                  </div>
                  ${sc.tests.map((tst, tIdx) => renderInteractiveMiniTest(`${tip.id}::sub::${sc.id}::${tIdx}`, tst)).join('')}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    // Comprehensive Topic Tests (Overarching Concept)
    const compTests = Array.isArray(tip.comprehensiveTests) && tip.comprehensiveTests.length
      ? tip.comprehensiveTests
      : (tip.konkoorExample ? [tip.konkoorExample] : []);

    const compTestsHtml = compTests.length ? `
      <div class="lesson-section-card">
        <h3 style="font-size:1.1rem; font-weight:800; margin-bottom:6px;">
          🎯 تست‌های جامع این مبحث در کنکور ارشد علوم شناختی
        </h3>
        <p style="font-size:0.83rem; color:var(--text-secondary); margin-bottom:14px;">
          اکنون که زیرمفاهیم را تمرین کردید، خودتان را با تست‌های جامع و ترکیبی این مبحث بسنجید:
        </p>
        <div style="display:flex; flex-direction:column; gap:12px;">
          ${compTests.map((tst, idx) => renderInteractiveMiniTest(`${tip.id}::comp::${idx}`, tst)).join('')}
        </div>
      </div>
    ` : '';

    // Related Grammar & Strategy Topics
    const relatedList = (tip.relatedIds || [])
      .map((rid) => tipById.get(rid))
      .filter(Boolean);

    const relatedHtml = relatedList.length ? `
      <div class="lesson-section-card">
        <h3 style="font-size:1.05rem; font-weight:800; margin-bottom:12px;">
          🔗 گرامرها و مباحث مرتبط با این درس
        </h3>
        <div class="related-tips-grid">
          ${relatedList.map((rt) => `
            <button type="button" class="related-mini-card" data-open-topic="${escapeHtml(rt.id)}">
              <div>
                <span style="font-size:0.72rem; font-weight:750; color:var(--apple-indigo);">${escapeHtml(rt.categoryLabelFa)}</span>
                <div style="font-size:0.9rem; font-weight:750; color:var(--text-primary); margin-top:4px; line-height:1.45;">
                  ${escapeHtml(rt.titleFa)}
                </div>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:var(--text-secondary); width:100%;">
                <span>${escapeHtml(rt.frequencyTextFa)}</span>
                <span style="color:var(--apple-blue); font-weight:700;">مشاهده درس ←</span>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    ` : '';

    return `
      <!-- Header & Overview Explanation -->
      <section class="lesson-section-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="unit-type-tag vocabulary">${escapeHtml(tip.categoryLabelFa)}</span>
            ${tip.chapterTitleFa ? `<span class="sec-chip">${escapeHtml(tip.chapterTitleFa.split(':')[0])} · درس ${toFa(tip.stepOrder || '')}</span>` : ''}
          </div>
          <span style="font-size:0.78rem; font-weight:750; color:${badgeColor};">
            ${escapeHtml(tip.importanceLabelFa)} · ${escapeHtml(tip.frequencyTextFa)}
          </span>
        </div>

        <h2 style="font-size:1.38rem; font-weight:800; line-height:1.4; margin-bottom:10px;">${escapeHtml(tip.titleFa)}</h2>

        ${tip.years && tip.years.length ? `
          <div style="display:flex; flex-wrap:wrap; gap:5px; align-items:center; margin-bottom:14px;">
            <span style="font-size:0.75rem; color:var(--text-tertiary);">سال‌های تکرار در کنکور علوم شناختی:</span>
            ${tip.years.map((y) => `<span class="year-mini-pill" style="cursor:default;">${toFa(y)}</span>`).join('')}
          </div>
        ` : ''}

        ${conceptsStripHtml}

        <div style="font-size:0.94rem; line-height:1.95; color:var(--text-primary); margin-top:16px;">
          ${formatExplanationFa(introText)}
        </div>

        ${tip.formulaEn ? `<pre class="formula-box" style="white-space:pre-wrap; margin-top:14px;">${escapeHtml(tip.formulaEn)}</pre>` : ''}

        ${Array.isArray(tip.pointsFa) && tip.pointsFa.length ? `
          <ul style="padding-right:18px; margin-top:12px; font-size:0.88rem; line-height:1.88; color:var(--text-secondary);">
            ${tip.pointsFa.map((pt) => `<li>${formatExplanationFa(pt)}</li>`).join('')}
          </ul>
        ` : ''}

        ${tip.trapFa ? `
          <div style="padding:12px 15px; border-radius:12px; background:var(--apple-orange-soft); font-size:0.86rem; line-height:1.8; margin-top:14px;">
            <strong>⚠️ دام پرتکرار طراح کنکور:</strong> ${formatExplanationFa(tip.trapFa)}
          </div>
        ` : ''}
      </section>

      ${subConceptsHtml}
      ${compTestsHtml}
      ${relatedHtml}
    `;
  }

  function renderInteractiveMiniTest(testKey, tst) {
    const chosen = view.practiceAnswers[testKey] || null;
    const badgeLabel = tst.sourceLabelFa
      ? tst.sourceLabelFa
      : (tst.year ? `کنکور ارشد علوم شناختی ${toFa(tst.year)} · سوال ${toFa(tst.qNum)}` : 'تست مفهومی و آموزشی');

    return `
      <div class="mini-test-box">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
          <span style="font-size:0.76rem; font-weight:750; color:var(--apple-indigo);">${escapeHtml(badgeLabel)}</span>
          ${tst.year && tst.sectionId ? `
            <button type="button" class="cta-link" style="font-size:0.75rem;" data-jump-exam="${tst.year}::${escapeHtml(tst.sectionId)}">مشاهده در کنکور ↗</button>
          ` : ''}
        </div>
        <div class="ltr" style="font-size:0.89rem; font-weight:600; margin-bottom:10px; line-height:1.6;">
          ${formatRichEnglish(tst.stemEn)}
        </div>
        <div class="mini-opts-grid">
          ${tst.options.map((o, idx) => {
            const n = idx + 1;
            let cls = 'opt-btn';
            if (chosen) {
              if (n === tst.answer) cls += ' review-correct';
              else if (n === chosen) cls += ' review-wrong';
            }
            return `
              <button type="button" class="${cls}" style="padding:9px 12px; font-size:0.84rem;" data-practice-ans="${escapeHtml(testKey)}::${n}">
                <span class="opt-left"><span class="opt-index" style="width:22px;height:22px;font-size:0.73rem;">${n}</span><span>${formatRichEnglish(o)}</span></span>
              </button>
            `;
          }).join('')}
        </div>
        ${chosen ? `
          <div style="margin-top:10px; font-size:0.85rem; line-height:1.85; color:var(--text-primary); border-top:1px solid var(--border-hairline); padding-top:10px;">
            <strong style="color:${chosen === tst.answer ? 'var(--apple-green)' : 'var(--apple-red)'};">
              ${chosen === tst.answer ? '✓ آفرین! پاسخ شما صحیح است:' : `✗ پاسخ صحیح گزینهٔ ${toFa(tst.answer)} است:`}
            </strong>
            <div style="margin-top:4px;">${formatExplanationFa(tst.explainFa)}</div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function bindTipsWorkspaceEvents() {
    document.querySelectorAll('[data-tmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        view.tipsMode = btn.dataset.tmode;
        view.activeTipId = null;
        pushRoute(true);
        render();
      });
    });

    document.querySelectorAll('[data-tcat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        view.tipsCategory = btn.dataset.tcat;
        pushRoute(false);
        render();
      });
    });

    const inp = document.getElementById('tipsSearchInput');
    if (inp) {
      inp.addEventListener('input', (e) => {
        view.tipsSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const again = document.getElementById('tipsSearchInput');
        if (again) { again.focus(); again.setSelectionRange(pos, pos); }
      });
    }

    document.querySelectorAll('[data-open-topic]').forEach((el) => {
      el.addEventListener('click', () => {
        view.tab = 'tips';
        view.tipsMode = 'topic';
        view.activeTipId = el.dataset.openTopic;
        pushRoute(true);
        render();
      });
    });

    const backTopicBtn = document.getElementById('backFromTopicBtn');
    if (backTopicBtn) {
      backTopicBtn.addEventListener('click', () => {
        navigateSmartBack(() => {
          view.tipsMode = 'browse';
          view.activeTipId = null;
        });
      });
    }

    document.querySelectorAll('[data-course-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        view.tipsMode = 'course';
        view.courseStepOrder = Number(btn.dataset.courseStep);
        pushRoute(true);
        render();
      });
    });

    document.querySelectorAll('[data-jump-course-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        view.tipsMode = 'course';
        view.courseStepOrder = Number(btn.dataset.jumpCourseStep);
        view.activeTipId = null;
        pushRoute(true);
        render();
      });
    });

    document.querySelectorAll('[data-toggle-tip-done]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.dataset.toggleTipDone;
        const now = Date.now();
        if (userState.completedTips[tid]) {
          delete userState.completedTips[tid];
          markEntityDeleted(`tip:${tid}`, now);
        } else {
          userState.completedTips[tid] = true;
          markEntityUpdated(`tip:${tid}`, now);
        }
        saveState();
        render();
      });
    });

    document.querySelectorAll('[data-complete-and-next]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [tid, nextOrd] = btn.dataset.completeAndNext.split('::');
        userState.completedTips[tid] = true;
        markEntityUpdated(`tip:${tid}`);
        saveState();
        view.tipsMode = 'course';
        view.courseStepOrder = Number(nextOrd);
        pushRoute(true);
        render();
      });
    });

    document.querySelectorAll('[data-open-concept]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        openConceptModal(btn.dataset.openConcept);
      });
    });

    document.querySelectorAll('[data-practice-ans]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lastSep = btn.dataset.practiceAns.lastIndexOf('::');
        const key = btn.dataset.practiceAns.slice(0, lastSep);
        const opt = Number(btn.dataset.practiceAns.slice(lastSep + 2));
        view.practiceAnswers[key] = opt;
        render();
      });
    });

    document.querySelectorAll('[data-jump-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [yr, secId] = btn.dataset.jumpExam.split('::');
        openSection(Number(yr), secId);
      });
    });
  }

  // ==========================================================================
  // MODALS: Plain-Language Concept Modal + Word Modal + Spotlight Search
  // ==========================================================================
  let lastModalTriggerEl = null;

  function captureModalTriggerFocus() {
    if (typeof document === 'undefined') return;
    const el = document.activeElement;
    if (
      el
      && el !== document.body
      && el !== document.documentElement
      && typeof el.focus === 'function'
      && (!el.closest || !el.closest('#modalRoot'))
    ) {
      lastModalTriggerEl = el;
    }
  }

  function closeActiveModal() {
    if (!view.modalType) return;
    if (view.modalType === 'auth' || view.modalType === 'contact') {
      view.modalType = null;
      view.modalPayload = null;
      authState.justRegisteredCreds = null;
      const mr = document.getElementById('modalRoot');
      if (mr) mr.innerHTML = '';
      if (window.location.hash.startsWith('#/contact') || /[?&]contact=/.test(window.location.hash)) {
        window.history.replaceState({ depth: internalHistoryDepth }, '', buildHashFromView());
      }
      const prevEl = lastModalTriggerEl;
      lastModalTriggerEl = null;
      if (prevEl && prevEl.isConnected && typeof prevEl.focus === 'function') {
        try {
          prevEl.focus({ preventScroll: true });
        } catch (_) {}
      }
      return;
    }
    navigateSmartBack(() => {
      view.modalType = null;
      view.modalPayload = null;
    });
  }

  function copyTelegramHandle(rawHandle, triggerBtn = null) {
    const cleanId = String(rawHandle || TELEGRAM_SUPPORT_ID).replace(/^@+/, '').trim() || TELEGRAM_SUPPORT_ID;
    const withAt = `@${cleanId}`;
    const doneUi = () => {
      showCognitoToast(`✓ آیدی تلگرام ${withAt} کپی شد!`);
      if (triggerBtn && triggerBtn.isConnected) {
        const origText = triggerBtn.dataset.origLabel || triggerBtn.textContent;
        triggerBtn.dataset.origLabel = origText;
        triggerBtn.textContent = '✓ کپی شد!';
        setTimeout(() => {
          if (triggerBtn.isConnected && triggerBtn.dataset.origLabel) {
            triggerBtn.textContent = triggerBtn.dataset.origLabel;
          }
        }, 1800);
      }
    };

    fallbackCopyText(withAt);
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(withAt).catch(() => {});
    }
    doneUi();
    return withAt;
  }

  function fallbackCopyText(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      ta.style.pointerEvents = 'none';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    } catch (_) {}
  }

  function openContactModal() {
    captureModalTriggerFocus();
    view.modalType = 'contact';
    view.modalPayload = null;
    renderContactModalDom();
  }

  function renderContactModalDom() {
    const modalRoot = document.getElementById('modalRoot');
    if (!modalRoot) return;
    const tgId = TELEGRAM_SUPPORT_ID;
    modalRoot.innerHTML = `
      <div class="modal-backdrop" id="modalBackdrop">
        <div class="apple-sheet contact-sheet" role="dialog" aria-modal="true" aria-label="تماس با ما">
          <div class="sheet-drag-handle"></div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span class="unit-type-tag passage">💬 ارتباط مستقیم و پشتیبانی</span>
            <button type="button" class="icon-circle-btn" id="closeModalBtn" aria-label="بستن">✕</button>
          </div>

          <h3 style="font-size:1.25rem; font-weight:800; margin-bottom:6px;">تماس با ما</h3>
          <p style="font-size:0.86rem; color:var(--text-secondary); line-height:1.8;">
            برای ارسال پیشنهادها، نظرات، انتقادها یا مطرح کردن هرگونه سؤال دربارهٔ سامانهٔ جامع زبان کنکور ارشد علوم شناختی (کوگنیتو)، مستقیماً در تلگرام پیام دهید:
          </p>

          <div class="contact-id-box">
            <div style="min-width:0;">
              <div style="font-size:0.73rem; color:var(--text-secondary); margin-bottom:2px;">آیدی اکانت تلگرام:</div>
              <div class="contact-id-handle ltr" id="contactModalTelegramHandle">@${escapeHtml(tgId)}</div>
            </div>
            <button type="button" class="contact-copy-btn" id="modalCopyTelegramBtn" data-copy-telegram="${escapeHtml(tgId)}">
              📋 کپی آیدی
            </button>
          </div>

          <div style="display:flex; flex-direction:column; gap:9px; margin-top:14px;">
            <a
              href="https://t.me/${encodeURIComponent(tgId)}"
              target="_blank"
              rel="noopener noreferrer"
              class="apple-btn-primary"
              id="modalTelegramWebLink"
              style="width:100%; justify-content:center; padding:13px 18px; font-size:0.92rem; border-radius:13px; text-decoration:none;"
            >
              ✈️ ارسال پیام در تلگرام (@${escapeHtml(tgId)})
            </a>
            <a
              href="tg://resolve?domain=${encodeURIComponent(tgId)}"
              class="apple-btn-secondary"
              id="modalTelegramAppLink"
              style="width:100%; justify-content:center; padding:11px 16px; font-size:0.84rem; border-radius:12px; text-decoration:none;"
            >
              📲 باز کردن مستقیم در اپلیکیشن تلگرام
            </a>
          </div>
        </div>
      </div>
    `;

    const closeBtn = document.getElementById('closeModalBtn');
    const sheetEl = modalRoot.querySelector('.contact-sheet');
    closeBtn.addEventListener('click', closeActiveModal);
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeActiveModal();
    });
    if (closeBtn && (!document.activeElement || !document.activeElement.closest || !document.activeElement.closest('.contact-sheet'))) {
      try {
        closeBtn.focus({ preventScroll: true });
      } catch (_) {}
    }
    if (sheetEl) {
      sheetEl.addEventListener('keydown', (ev) => {
        if (ev.key !== 'Tab') return;
        const focusables = Array.from(
          sheetEl.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (ev.shiftKey && document.activeElement === first) {
          ev.preventDefault();
          last.focus({ preventScroll: true });
        } else if (!ev.shiftKey && document.activeElement === last) {
          ev.preventDefault();
          first.focus({ preventScroll: true });
        }
      });
    }
  }

  function openConceptModal(conceptId) {
    indexAllData();
    const concept = conceptById.get(conceptId);
    if (!concept) return;
    view.modalType = 'concept';
    view.modalPayload = concept.id;
    pushRoute(false);
    renderConceptModalDom(concept.id);
  }

  function renderConceptModalDom(conceptId) {
    const c = conceptById.get(conceptId);
    const modalRoot = document.getElementById('modalRoot');
    if (!c || !modalRoot) return;

    const relatedTopics = (c.relatedTopicIds || [])
      .map((tid) => tipById.get(tid))
      .filter(Boolean);

    modalRoot.innerHTML = `
      <div class="modal-backdrop" id="modalBackdrop">
        <div class="apple-sheet word-detail-sheet" role="dialog" aria-modal="true">
          <div class="sheet-drag-handle"></div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
            <span class="unit-type-tag passage">💡 توضیح مفهوم پایه به زبان ساده</span>
            <button class="icon-circle-btn" id="closeModalBtn" aria-label="بستن">✕</button>
          </div>

          <h3 style="font-size:1.35rem; font-weight:800; margin-bottom:4px;">${escapeHtml(c.termFa)}</h3>
          <div class="ltr" style="font-size:0.88rem; color:var(--apple-indigo); font-weight:700; margin-bottom:14px;">
            ${escapeHtml(c.termEn)}
          </div>

          <div style="font-size:0.93rem; line-height:1.95; color:var(--text-primary); background:var(--bg-canvas); border:1px solid var(--border-hairline); padding:14px 16px; border-radius:14px; margin-bottom:12px;">
            ${formatExplanationFa(c.simpleExplainFa)}
          </div>

          ${c.analogyFa ? `
            <div class="key-tip-callout" style="margin-bottom:14px;">
              <strong>🔑 رمز یادسپاری سریع:</strong> ${formatExplanationFa(c.analogyFa)}
            </div>
          ` : ''}

          ${Array.isArray(c.examples) && c.examples.length ? `
            <div class="examples-stack" style="margin-bottom:16px;">
              <div style="font-size:0.78rem; font-weight:750; color:var(--text-secondary);">مثال‌های ساده و روشن:</div>
              ${c.examples.map((ex) => `
                <div class="example-item">
                  <div class="example-en">${formatExplanationFa(ex.en)}</div>
                  <div class="example-fa">${formatExplanationFa(ex.fa)}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${Array.isArray(c.tests) && c.tests.length ? `
            <div style="margin-bottom:16px; display:flex; flex-direction:column; gap:10px;">
              <div style="font-size:0.82rem; font-weight:800; color:var(--apple-blue);">✍️ تست فوری همین مفهوم پایه:</div>
              ${c.tests.map((tst, idx) => renderInteractiveMiniTest(`concept::${c.id}::${idx}`, tst)).join('')}
            </div>
          ` : ''}

          ${relatedTopics.length ? `
            <div style="border-top:1px solid var(--border-hairline); padding-top:12px;">
              <div style="font-size:0.78rem; font-weight:750; color:var(--text-secondary); margin-bottom:8px;">درس‌های مرتبط با این مفهوم:</div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${relatedTopics.map((rt) => `
                  <button type="button" class="pill-tab" data-modal-open-topic="${escapeHtml(rt.id)}" style="font-size:0.78rem;">
                    ${escapeHtml(rt.titleFa.split('(')[0].trim())} ←
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    document.getElementById('closeModalBtn').addEventListener('click', closeActiveModal);
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeActiveModal();
    });

    modalRoot.querySelectorAll('[data-practice-ans]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lastSep = btn.dataset.practiceAns.lastIndexOf('::');
        const key = btn.dataset.practiceAns.slice(0, lastSep);
        const opt = Number(btn.dataset.practiceAns.slice(lastSep + 2));
        view.practiceAnswers[key] = opt;
        renderConceptModalDom(conceptId);
      });
    });

    modalRoot.querySelectorAll('[data-modal-open-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        view.modalType = null;
        view.modalPayload = null;
        view.tab = 'tips';
        view.tipsMode = 'topic';
        view.activeTipId = btn.dataset.modalOpenTopic;
        pushRoute(true);
        render();
      });
    });
  }

  function openWordDetailModal(wordKey) {
    indexAllData();
    const clean = String(wordKey || '').trim().toLowerCase();
    let item = vocabByWord.get(clean);
    if (!item) {
      for (const v of getVocab()) {
        if (clean.startsWith(v.word.toLowerCase().slice(0, 5)) || v.word.toLowerCase().startsWith(clean.slice(0, 5))) {
          item = v;
          break;
        }
      }
    }
    if (!item) {
      view.tab = 'vocab';
      view.vocabMode = 'browse';
      view.vocabSearch = wordKey;
      view.modalType = null;
      pushRoute(true);
      render();
      return;
    }

    view.modalType = 'word';
    view.modalPayload = item.id;
    pushRoute(false);
    renderWordDetailModalDom(item.id);
  }

  function updateBackgroundAfterModalLearnChange(wordId) {
    syncTopNavDueBadges();
    // Update minimal card badge in-place if on browse grid
    const safeSel = typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(wordId) : wordId;
    const card = document.querySelector(`.vocab-minimal-card[data-open-word="${safeSel}"]`);
    if (card) {
      const existingPill = card.querySelector('.vcard-learn-pill');
      const nextHtml = renderCardLearnMiniBadge(wordId);
      if (existingPill) {
        if (nextHtml) existingPill.outerHTML = nextHtml;
        else existingPill.remove();
      } else if (nextHtml) {
        const domTag = card.querySelector('.domain-tag');
        if (domTag) domTag.insertAdjacentHTML('afterend', nextHtml);
      }
    }
    // If on Leitner tab behind the modal, refresh either active study card/dock or overview without touching #modalRoot
    if (view.tab === 'vocab' && view.vocabMode === 'leitner') {
      if (view.leitnerStudying) {
        updateLeitnerStudyInPlace(false);
      } else {
        const root = document.getElementById('appRoot');
        if (root) {
          root.innerHTML = renderVocabHub();
          bindVocabEvents();
          syncLoadedGlassMedia(root);
        }
      }
    }
  }

  function renderWordDetailModalDom(wordId, skipSheetAnim = false) {
    indexAllData();
    const item = vocabByWord.get(String(wordId).toLowerCase());
    const modalRoot = document.getElementById('modalRoot');
    if (!item || !modalRoot) return;

    const rec = getWordLeitnerRecord(item.id);
    const stageInfo = getStageBadgeInfo(rec);
    const isKnownActive = isWordMasteredOrKnown(item.id);
    const isInBoxActive = isWordInLeitnerBox(item.id);
    const sheetStyle = skipSheetAnim ? ' style="animation:none;"' : '';

    modalRoot.innerHTML = `
      <div class="modal-backdrop" id="modalBackdrop"${skipSheetAnim ? ' style="animation:none;"' : ''}>
        <div class="apple-sheet word-detail-sheet" role="dialog" aria-modal="true"${sheetStyle}>
          <div class="sheet-drag-handle"></div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; gap:8px; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="exam-year-pill">${escapeHtml(item.importanceLabelFa)} · ${toFa(item.years.length)} سال کنکور</span>
              ${renderDomainBadgeHtml(item, null)}
            </div>
            <button class="icon-circle-btn" id="closeModalBtn" aria-label="بستن">✕</button>
          </div>

          <div class="word-modal-grid">
            <div class="modal-media-col">
              <div class="modal-square-frame">
                ${renderSquareGlassImage(item.imageUrl, item.word, '', true, item.id)}
              </div>
            </div>
            <div>
              <div class="ltr" style="display:flex; align-items:center; gap:10px; margin-bottom:6px;">
                <span style="font-size:1.75rem; font-weight:800;">${escapeHtml(item.word)}</span>
                <span style="color:var(--text-tertiary); font-weight:600;">${escapeHtml(item.pos || '')}</span>
                <button class="speak-btn" id="modalSpeakBtn">🔊</button>
              </div>
              <div style="font-size:1.12rem; font-weight:800; color:var(--apple-blue); margin-bottom:6px;">${escapeHtml(item.meaningFa)}</div>
              <div class="ltr" style="font-size:0.86rem; color:var(--text-secondary); line-height:1.5;">${escapeHtml(item.defEn)}</div>
              ${item.synonyms && item.synonyms.length ? `<div class="ltr" style="font-size:0.79rem; margin-top:8px;"><strong>Synonyms:</strong> ${escapeHtml(item.synonyms.join(', '))}</div>` : ''}
              <div style="margin-top:10px;">
                <span class="unit-type-tag ${stageInfo.cls}">${escapeHtml(stageInfo.label)}</span>
              </div>

              ${rec && rec.stage !== 'known_initial' ? `
                <div style="margin-top:10px;">
                  ${renderLeitnerStepperHtml(rec)}
                </div>
              ` : ''}

              <!-- Q5: 2-Button Learning Status Selector inside Card Modal -->
              <div class="modal-learning-box" role="group" aria-label="وضعیت یادگیری واژه">
                <div class="modal-learning-label">وضعیت یادگیری شما برای این واژه:</div>
                <div class="modal-learning-actions">
                  <button
                    type="button"
                    class="modal-learn-btn is-know ${isKnownActive ? 'is-active' : ''}"
                    data-modal-learning="${escapeHtml(item.id)}::know"
                    aria-pressed="${isKnownActive ? 'true' : 'false'}"
                  >
                    ✅ بلدم
                  </button>
                  <button
                    type="button"
                    class="modal-learn-btn is-dontknow ${isInBoxActive ? 'is-active' : ''}"
                    data-modal-learning="${escapeHtml(item.id)}::dontknow"
                    aria-pressed="${isInBoxActive ? 'true' : 'false'}"
                  >
                    ❌ بلد نیستم (ورود به چرخهٔ لایتنر)
                  </button>
                </div>
              </div>
            </div>
          </div>

          ${renderWordExamplesHtml(item)}

          <h4 style="font-size:0.9rem; font-weight:800; margin:16px 0 10px;">
            📅 تاریخچهٔ حضور در کنکورهای ارشد (${item.years.map(toFa).join(' ، ')}):
          </h4>
          <div style="display:flex; flex-direction:column; gap:10px; max-height:280px; overflow-y:auto;">
            ${(item.appearances || []).map((ap) => renderKonkoorAppearanceCard(item, ap)).join('')}
          </div>
        </div>
      </div>
    `;

    document.getElementById('closeModalBtn').addEventListener('click', closeActiveModal);
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeActiveModal();
    });
    document.getElementById('modalSpeakBtn').addEventListener('click', (e) => speakWord(item.word, e));
    syncLoadedGlassMedia(modalRoot);
  }

  function openSpotlightModal() {
    view.modalType = 'spotlight';
    view.modalPayload = null;
    pushRoute(false);
    renderSpotlightModalDom();
  }

  function renderSpotlightModalDom() {
    const modalRoot = document.getElementById('modalRoot');
    if (!modalRoot) return;
    modalRoot.innerHTML = `
      <div class="modal-backdrop" id="modalBackdrop">
        <div class="apple-sheet" style="max-width:640px;">
          <div class="sheet-drag-handle"></div>
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
            <input type="text" id="spotlightInput" class="apple-input" style="height:44px; font-size:0.94rem; padding-right:16px;" placeholder="جستجوی واژه، مفهوم گرامری، درس یا موضوع پسیج..." autofocus />
            <button class="icon-circle-btn" id="closeModalBtn">✕</button>
          </div>
          <div id="spotlightResults" style="display:flex; flex-direction:column; gap:8px; max-height:380px; overflow-y:auto;">
            <div style="text-align:center; padding:24px; color:var(--text-tertiary); font-size:0.85rem;">
              عبارت مورد نظر خود را تایپ کنید (مثلاً: ضمیر موصولی، وجه‌وصفی، emulate، حافظه...)
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('closeModalBtn').addEventListener('click', closeActiveModal);
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeActiveModal();
    });

    const inp = document.getElementById('spotlightInput');
    const resBox = document.getElementById('spotlightResults');
    inp.focus();

    inp.addEventListener('input', () => {
      const q = inp.value.trim().toLowerCase();
      if (q.length < 2) {
        resBox.innerHTML = `<div style="text-align:center; padding:24px; color:var(--text-tertiary); font-size:0.85rem;">حداقل ۲ حرف وارد کنید...</div>`;
        return;
      }

      const hits = [];
      for (const c of getConcepts()) {
        if (`${c.termFa} ${c.termEn} ${c.shortDefFa}`.toLowerCase().includes(q)) {
          hits.push({
            kind: '💡 مفهوم پایه به زبان ساده',
            title: `${c.termFa} (${c.termEn})`,
            sub: c.shortDefFa,
            action: () => {
              view.modalType = 'concept';
              view.modalPayload = c.id;
              window.history.replaceState({ depth: internalHistoryDepth }, '', buildHashFromView());
              renderConceptModalDom(c.id);
            },
          });
          if (hits.length >= 4) break;
        }
      }
      for (const t of getTips()) {
        if (`${t.titleFa} ${t.teaserFa || ''} ${t.simpleIntroFa || ''}`.toLowerCase().includes(q)) {
          hits.push({
            kind: '📐 درس گرامر و تست‌زنی',
            title: t.titleFa,
            sub: t.frequencyTextFa,
            action: () => {
              view.modalType = null;
              view.tab = 'tips';
              view.tipsMode = 'topic';
              view.activeTipId = t.id;
              pushRoute(true);
              render();
            },
          });
          if (hits.length >= 9) break;
        }
      }
      for (const v of getVocab()) {
        if (v.word.toLowerCase().includes(q) || v.meaningFa.includes(q)) {
          hits.push({
            kind: '🖼️ واژه کنکور',
            title: `${v.word} — ${v.meaningFa}`,
            sub: `کنکورهای: ${v.years.map(toFa).join('، ')}`,
            action: () => {
              view.modalType = 'word';
              view.modalPayload = v.id;
              window.history.replaceState({ depth: internalHistoryDepth }, '', buildHashFromView());
              renderWordDetailModalDom(v.id);
            },
          });
          if (hits.length >= 14) break;
        }
      }
      for (const ex of getExams()) {
        for (const sec of ex.sections) {
          if (`${sec.titleFa} ${sec.topicFa || ''} ${sec.passage || ''}`.toLowerCase().includes(q)) {
            hits.push({
              kind: `کنکور ${ex.yearLabel}`,
              title: sec.titleFa,
              sub: sec.topicFa || '',
              action: () => openSection(ex.year, sec.id),
            });
          }
          if (hits.length >= 18) break;
        }
        if (hits.length >= 18) break;
      }

      if (!hits.length) {
        resBox.innerHTML = `<div style="text-align:center; padding:24px; color:var(--text-secondary);">نتیجه‌ای یافت نشد.</div>`;
        return;
      }

      resBox.innerHTML = hits.slice(0, 16).map((h, idx) => `
        <button class="opt-btn" style="direction:rtl; text-align:right; font-family:var(--font-fa);" data-spot-idx="${idx}">
          <div>
            <div style="font-size:0.73rem; color:var(--apple-blue); font-weight:750;">${escapeHtml(h.kind)}</div>
            <div style="font-size:0.88rem; font-weight:700;">${escapeHtml(h.title)}</div>
            <div style="font-size:0.76rem; color:var(--text-secondary);">${escapeHtml(h.sub)}</div>
          </div>
          <span style="color:var(--apple-blue);">←</span>
        </button>
      `).join('');

      resBox.querySelectorAll('[data-spot-idx]').forEach((b) => {
        b.addEventListener('click', () => hits[Number(b.dataset.spotIdx)].action());
      });
    });
  }

  // ==========================================================================
  // Simple Username + Password Auth Modal & Account/Admin Cloud Sheet
  // ==========================================================================
  async function fetchAdminImageReports() {
    if (!isAdminUser() || typeof fetch !== 'function') return;
    try {
      const headers = { Accept: 'application/json' };
      if (authState.token) headers.Authorization = `Bearer ${authState.token}`;
      const resp = await fetch(buildApiUrl('/api/image-reports'), {
        method: 'GET',
        headers,
        cache: 'no-store',
      });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && Array.isArray(data.summary)) {
        authState.adminReportsSummary = data.summary;
        if (view.modalType === 'auth' && authState.user) {
          renderAuthModalDom();
        }
      }
    } catch (_) {}
  }

  function openAuthModal(preferredMode = '') {
    captureModalTriggerFocus();
    if (!authState.user) {
      if (preferredMode === 'login' || preferredMode === 'register') {
        authState.authTab = preferredMode;
      }
    } else if (isAdminUser()) {
      fetchAdminImageReports();
    }
    view.modalType = 'auth';
    view.modalPayload = null;
    renderAuthModalDom();
  }

  function loadPerUserLocalCache(usernameRaw) {
    if (!usernameRaw) return null;
    const normU = normalizeDigitsAsciiClient(usernameRaw).trim().toLowerCase();
    if (!normU) return null;
    try {
      const raw = localStorage.getItem(USER_CACHE_PFX + normU);
      return raw ? sanitizeStateObject(JSON.parse(raw)) : null;
    } catch (_) {
      return null;
    }
  }

  async function loadPerUserLocalCacheAsync(usernameRaw) {
    if (!usernameRaw) return null;
    const normU = normalizeDigitsAsciiClient(usernameRaw).trim().toLowerCase();
    if (!normU) return null;
    const lsSnap = loadPerUserLocalCache(normU);
    let idbSnap = null;
    try {
      const rawIdb = await idbGet('user_cache:' + normU);
      if (rawIdb && typeof rawIdb === 'object') {
        idbSnap = sanitizeStateObject(rawIdb);
      }
    } catch (_) {}
    if (lsSnap && idbSnap) return mergeUserStatesClient(idbSnap, lsSnap);
    return lsSnap || idbSnap || null;
  }

  const CLIENT_USERNAME_RE = /^[a-zA-Z0-9_.-]{3,32}$/;
  const CLIENT_RESERVED_ADMINS = new Set(['admin', 'alishams', 'alishamsss', 'root', 'owner', 'moderator']);

  function validateClientCredentials(rawUsername, rawPassword, isReg) {
    const cleanedUser = normalizeDigitsAsciiClient(rawUsername).trim();
    if (!cleanedUser) return { ok: false, error: 'لطفاً نام کاربری را وارد کنید.' };
    if (cleanedUser.length < 3) return { ok: false, error: 'نام کاربری باید حداقل ۳ حرف یا عدد انگلیسی باشد.' };
    if (cleanedUser.length > 32) return { ok: false, error: 'نام کاربری نباید بیشتر از ۳۲ کاراکتر باشد.' };
    if (!CLIENT_USERNAME_RE.test(cleanedUser)) {
      return {
        ok: false,
        error: 'نام کاربری فقط می‌تواند شامل حروف انگلیسی، اعداد و علامت‌های نقطه (.)، خط تیره (-) یا زیرخط (_) بدون فاصله باشد.',
      };
    }
    const normPwd = normalizeDigitsAsciiClient(rawPassword);
    if (!normPwd) return { ok: false, error: 'لطفاً رمز عبور را وارد کنید.' };
    if (isReg && normPwd.length < 4) return { ok: false, error: 'رمز عبور باید حداقل ۴ کاراکتر باشد.' };
    if (normPwd.length > 128) return { ok: false, error: 'رمز عبور نباید بیشتر از ۱۲۸ کاراکتر باشد.' };
    return { ok: true, displayUsername: cleanedUser, usernameNorm: cleanedUser.toLowerCase(), password: normPwd };
  }

  async function hashClientPasswordHex(password, saltHex) {
    const msg = `${saltHex}::cognito_v1::${password}`;
    if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(msg));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    let h1 = 0x811c9dc5;
    for (let i = 0; i < msg.length; i++) {
      h1 ^= msg.charCodeAt(i);
      h1 = Math.imul(h1, 0x01000193) >>> 0;
    }
    return h1.toString(16).padStart(8, '0') + '_' + msg.length;
  }

  async function loadLocalAccountsMap() {
    let lsMap = {};
    try {
      const raw = localStorage.getItem(LOCAL_ACCOUNTS_KEY);
      if (raw) lsMap = JSON.parse(raw) || {};
    } catch (_) {}
    let idbMap = {};
    try {
      const fromIdb = await idbGet('local_accounts_v1');
      if (fromIdb && typeof fromIdb === 'object') idbMap = fromIdb;
    } catch (_) {}
    return Object.assign({}, idbMap, lsMap);
  }

  function saveLocalAccountsMap(mapObj) {
    try {
      localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(mapObj));
    } catch (_) {}
    idbPut('local_accounts_v1', mapObj);
  }

  function updateLocalAccountVaultState(usernameRaw, nextStateObj) {
    if (!usernameRaw) return;
    const normU = normalizeDigitsAsciiClient(usernameRaw).trim().toLowerCase();
    if (!normU) return;
    loadLocalAccountsMap().then((accMap) => {
      if (accMap[normU]) {
        accMap[normU].state = sanitizeStateObject(nextStateObj);
        accMap[normU].updatedAt = Date.now();
        saveLocalAccountsMap(accMap);
      }
    }).catch(() => {});
  }

  async function localVaultRegisterOrLogin(isReg, rawUser, rawPass, initialOrGuestState) {
    const v = validateClientCredentials(rawUser, rawPass, isReg);
    if (!v.ok) return { ok: false, error: v.error };
    const accMap = await loadLocalAccountsMap();
    const existing = accMap[v.usernameNorm] || null;

    if (isReg) {
      if (CLIENT_RESERVED_ADMINS.has(v.usernameNorm)) {
        return { ok: false, error: 'این نام کاربری رزرو شده است؛ لطفاً نام کاربری دیگری انتخاب کنید.' };
      }
      if (existing) {
        return { ok: false, error: 'این نام کاربری قبلاً در این دستگاه ثبت شده است. از تب «ورود به حساب قبلی» وارد شوید.' };
      }
      const salt = Math.random().toString(36).slice(2) + Date.now().toString(36);
      const pwHash = await hashClientPasswordHex(v.password, salt);
      const cleanSt = sanitizeStateObject(initialOrGuestState || {});
      accMap[v.usernameNorm] = {
        displayUsername: v.displayUsername,
        salt,
        pwHash,
        state: cleanSt,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      saveLocalAccountsMap(accMap);
      persistPerUserSnapshot(v.displayUsername, cleanSt);
      return {
        ok: true,
        localVaultOnly: true,
        token: 'local_' + salt,
        user: { username: v.displayUsername, isAdmin: false },
        state: cleanSt,
      };
    }

    if (!existing) {
      return {
        ok: false,
        error: 'سرور ابری در حال حاضر در دسترس نیست و این نام کاربری در حافظهٔ این دستگاه یافت نشد (اگر فایل پشتیبان دارید، از دکمهٔ «بازیابی از فایل پشتیبان» استفاده کنید).',
      };
    }
    const checkHash = await hashClientPasswordHex(v.password, existing.salt);
    if (checkHash !== existing.pwHash) {
      return { ok: false, error: 'نام کاربری یا رمز عبور اشتباه است.' };
    }
    const storedSt = sanitizeStateObject(existing.state || {});
    const mergedSt = initialOrGuestState ? mergeUserStatesClient(storedSt, initialOrGuestState) : storedSt;
    existing.state = mergedSt;
    existing.updatedAt = Date.now();
    saveLocalAccountsMap(accMap);
    persistPerUserSnapshot(existing.displayUsername, mergedSt);
    return {
      ok: true,
      localVaultOnly: true,
      token: 'local_' + existing.salt,
      user: { username: existing.displayUsername, isAdmin: false },
      state: mergedSt,
    };
  }

  function exportProgressBackupFile() {
    try {
      const uname = (authState.user && authState.user.username) ? authState.user.username : 'guest';
      const payload = {
        app: 'Cognito',
        schemaVersion: 2,
        exportedAt: new Date().toISOString(),
        username: uname,
        state: userState,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      const dlUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const dateTag = new Date().toISOString().slice(0, 10);
      a.href = dlUrl;
      a.download = `cognito-backup-${uname}-${dateTag}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(dlUrl), 1500);
      showCognitoToast('✓ فایل پشتیبان پیشرفت شما دانلود شد.');
    } catch (_) {
      showCognitoToast('خطا در ساخت فایل پشتیبان.');
    }
  }

  function triggerImportProgressBackupFile() {
    let fileInp = document.getElementById('cognitoHiddenBackupFileInput');
    if (!fileInp) {
      fileInp = document.createElement('input');
      fileInp.type = 'file';
      fileInp.id = 'cognitoHiddenBackupFileInput';
      fileInp.accept = '.json,application/json';
      fileInp.style.display = 'none';
      document.body.appendChild(fileInp);
      fileInp.addEventListener('change', async () => {
        const f = fileInp.files && fileInp.files[0];
        fileInp.value = '';
        if (!f) return;
        try {
          const text = await f.text();
          const parsed = JSON.parse(text);
          const incomingState = (parsed && parsed.state && typeof parsed.state === 'object') ? parsed.state : parsed;
          if (!incomingState || typeof incomingState !== 'object') {
            throw new Error('invalid');
          }
          const merged = mergeUserStatesClient(userState, incomingState);
          hydrateUserStateInPlace(merged);
          saveState({ immediateCloud: true });
          applyTheme();
          render();
          if (view.modalType === 'auth') {
            renderAuthModalDom('✓ فایل پشتیبان با موفقیت ادغام و ذخیره شد!', 'success');
          }
          showCognitoToast('✓ پیشرفت شما از فایل پشتیبان با موفقیت بازیابی شد!');
        } catch (_) {
          if (view.modalType === 'auth') {
            renderAuthModalDom('فایل انتخاب‌شده معتبر نیست؛ لطفاً فایل پشتیبان JSON کوگنیتو را انتخاب کنید.', 'error');
          } else {
            showCognitoToast('فایل پشتیبان معتبر نیست.');
          }
        }
      });
    }
    fileInp.click();
  }

  async function handleAccountLogout() {
    // 1. Always persist full per-user snapshot to both localStorage and IndexedDB BEFORE clearing active workspace
    if (authState.user && authState.user.username) {
      persistPerUserSnapshot(authState.user.username, userState);
      if (authState.localVaultOnly) {
        updateLocalAccountVaultState(authState.user.username, userState);
      }
    }

    let flushedOnline = true;
    if (authState.dirty && authState.token && !authState.localVaultOnly) {
      flushedOnline = await pushStateToCloudNow({ keepalive: false });
    }
    const oldToken = authState.token;
    const wasLocalOnly = Boolean(authState.localVaultOnly);
    authState.token = '';
    authState.user = null;
    authState.stateOwner = null;
    authState.dirty = false;
    authState.localVaultOnly = false;
    authState.dirtyEntityKeys.clear();
    authState.justRegisteredCreds = null;
    authState.adminReportsSummary = [];
    persistAuthMeta();

    // 2. Reset active workspace to clean default so another person on the same device never inherits private data
    const keepTheme = userState.theme;
    const cleanNext = safeCloneDefaultState();
    cleanNext.theme = keepTheme;
    hydrateUserStateInPlace(cleanNext);
    saveState({ fromServerSync: true });
    applyTheme();

    if (oldToken && !wasLocalOnly && typeof fetch === 'function') {
      fetch(buildApiUrl('/api/auth/logout'), {
        method: 'POST',
        headers: { Authorization: `Bearer ${oldToken}` },
      }).catch(() => {});
    }

    closeActiveModal();
    render();
    if (!flushedOnline) {
      showCognitoToast('از حساب خارج شدید (تغییرات آفلاین در حافظهٔ امن دستگاه محفوظ است و در ورود بعدی همگام‌سازی می‌شود).', 4200);
    } else {
      showCognitoToast('با موفقیت از حساب کاربری خارج شدید.');
    }
  }

  function renderAuthModalDom(bannerMsg = '', bannerKind = '') {
    const modalRoot = document.getElementById('modalRoot');
    if (!modalRoot) return;

    const bannerHtml = bannerMsg
      ? `<div class="auth-msg-banner ${bannerKind === 'success' ? 'is-success' : 'is-error'}" id="authModalBanner">${escapeHtml(bannerMsg)}</div>`
      : `<div id="authModalBanner" style="display:none;"></div>`;

    // A. Logged-in Account & Cloud Sync Sheet (+ Admin Panel for Reported Images)
    if (authState.user && authState.user.username) {
      const uname = escapeHtml(authState.user.username);
      const leitnerTotal = Object.keys(userState.leitner || {}).length;
      const doneExamsCount = Object.keys(userState.completedSections || {}).length;
      const statusBadgeText = authState.localVaultOnly
        ? '💾 ذخیرهٔ دائمی در حافظهٔ این دستگاه فعال است'
        : '☁️ ذخیرهٔ دائمی پیشرفت فعال است';
      const postSignupBox = authState.justRegisteredCreds ? `
        <div class="auth-warning-callout" style="border-color:rgba(52,199,89,0.5); background:var(--apple-green-soft);">
          <div style="font-weight:800; color:var(--apple-green); margin-bottom:4px;">🎉 حساب شما ساخته شد و تمام پیشرفتتان ذخیره گردید!</div>
          <div style="margin-bottom:8px;">
            لطفاً همین الان نام کاربری (<strong class="ltr">${escapeHtml(authState.justRegisteredCreds.username)}</strong>) و رمز عبور خود را یادداشت یا کپی کنید؛ چون شماره تلفن دریافت نشده و در صورت فراموشی قابل بازیابی نیست.
          </div>
          <button type="button" class="apple-btn-secondary" id="copyCredsBtn" style="width:100%; justify-content:center; font-size:0.8rem;">
            📋 کپی نام کاربری و رمز برای یادداشت در نوت گوشی
          </button>
        </div>
      ` : '';

      const adminPanelHtml = isAdminUser() ? `
        <div class="admin-reports-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:0.82rem; font-weight:800;">🛡️ گزارش‌های «عکس نامرتبط» کاربران</span>
            <button type="button" class="cta-link" id="refreshAdminReportsBtn" style="font-size:0.74rem;">بروزرسانی ↻</button>
          </div>
          ${(!authState.adminReportsSummary || authState.adminReportsSummary.length === 0) ? `
            <div style="font-size:0.78rem; color:var(--text-tertiary); padding:10px; text-align:center; background:var(--bg-canvas); border-radius:10px;">
              هنوز گزارشی ثبت نشده است.
            </div>
          ` : `
            <div style="display:flex; flex-direction:column; gap:6px; max-height:190px; overflow-y:auto;">
              ${authState.adminReportsSummary.map((r) => {
                const wObj = findVocabItemById(r.wordId);
                return `
                  <div class="admin-report-row">
                    <div>
                      <strong class="ltr">${escapeHtml(wObj ? wObj.word : r.wordId)}</strong>
                      <span style="color:var(--apple-orange); font-weight:750; margin-right:6px;">(${toFa(r.count)} گزارش)</span>
                    </div>
                    <div style="display:flex; gap:6px; align-items:center;">
                      <button type="button" class="apple-btn-secondary" style="padding:4px 9px; font-size:0.72rem;" data-admin-open-word="${escapeHtml(r.wordId)}">مشاهده ↗</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      ` : '';

      modalRoot.innerHTML = `
        <div class="modal-backdrop" id="modalBackdrop">
          <div class="apple-sheet auth-sheet" role="dialog" aria-modal="true" aria-label="حساب کاربری و ذخیره ابری">
            <div class="sheet-drag-handle"></div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
              <span class="unit-type-tag passage">${statusBadgeText}</span>
              <button type="button" class="icon-circle-btn" id="closeModalBtn" aria-label="بستن">✕</button>
            </div>

            ${postSignupBox}
            ${bannerHtml}

            <div style="padding:14px 16px; border-radius:14px; background:var(--bg-canvas); border:1px solid var(--border-hairline); margin-bottom:14px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                <div>
                  <div style="font-size:0.75rem; color:var(--text-secondary);">نام کاربری شما (حتماً به خاطر بسپارید):</div>
                  <div class="ltr" style="font-size:1.2rem; font-weight:800; margin-top:2px;">@${uname}</div>
                </div>
                ${isAdminUser() ? `<span class="exam-year-pill">مدیر سامانه</span>` : ''}
              </div>
              <div style="display:flex; gap:14px; margin-top:10px; padding-top:10px; border-top:1px solid var(--border-hairline); font-size:0.78rem; color:var(--text-secondary);">
                <span>📦 واژگان ثبت‌شده: <strong>${toFa(leitnerTotal)}</strong></span>
                <span>📝 بخش‌های حل‌شده: <strong>${toFa(doneExamsCount)}</strong></span>
              </div>
            </div>

            <div class="auth-warning-callout" style="margin-bottom:14px;">
              ⚠️ <strong>یادآوری مهم:</strong> نام کاربری (<span class="ltr" style="font-weight:800;">${uname}</span>) و رمز عبور خود را فراموش نکنید؛ چون شماره تلفن دریافت نمی‌شود و در صورت فراموشی قابل بازیابی نیست.
            </div>

            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
              <button type="button" class="apple-btn-primary" id="forceSyncNowBtn" style="flex:1; justify-content:center; padding:11px 14px;">
                ${authState.syncing ? '⏳ در حال همگام‌سازی...' : '☁️ ذخیره و همگام‌سازی فوری الان'}
              </button>
              <button type="button" class="apple-btn-secondary" id="logoutAccountBtn" style="padding:11px 14px; color:var(--apple-red);">
                خروج از حساب
              </button>
            </div>

            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
              <button type="button" class="apple-btn-secondary" id="exportBackupBtn" style="flex:1; justify-content:center; padding:8px 10px; font-size:0.76rem;">
                📥 دانلود فایل پشتیبان
              </button>
              <button type="button" class="apple-btn-secondary" id="importBackupBtn" style="flex:1; justify-content:center; padding:8px 10px; font-size:0.76rem;">
                📤 بازیابی از فایل پشتیبان
              </button>
            </div>

            ${adminPanelHtml}
          </div>
        </div>
      `;

      document.getElementById('closeModalBtn').addEventListener('click', closeActiveModal);
      document.getElementById('modalBackdrop').addEventListener('click', (e) => {
        if (e.target.id === 'modalBackdrop') closeActiveModal();
      });

      const copyBtn = document.getElementById('copyCredsBtn');
      if (copyBtn && authState.justRegisteredCreds) {
        copyBtn.addEventListener('click', () => {
          const txt = `سامانه کوگنیتو (زبان ارشد علوم شناختی)\nنام کاربری: ${authState.justRegisteredCreds.username}\nرمز عبور: ${authState.justRegisteredCreds.password}`;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txt).then(() => {
              showCognitoToast('✓ مشخصات ورود کپی شد — در نوت گوشی ذخیره کنید!');
            }).catch(() => {});
          }
          copyBtn.textContent = '✓ در کلیپ‌بورد کپی شد!';
        });
      }

      const syncBtn = document.getElementById('forceSyncNowBtn');
      if (syncBtn) {
        syncBtn.addEventListener('click', async () => {
          syncBtn.disabled = true;
          syncBtn.textContent = '⏳ در حال همگام‌سازی...';
          const ok = await pushStateToCloudNow({ keepalive: false });
          if (ok) {
            renderAuthModalDom(
              authState.localVaultOnly
                ? '✓ تمام اطلاعات شما در حافظهٔ دائمی این دستگاه ذخیره شد.'
                : '✓ تمام اطلاعات شما با موفقیت روی سرور ذخیره شد.',
              'success'
            );
          } else {
            renderAuthModalDom('ارتباط موقتاً برقرار نشد؛ اطلاعات در مرورگر شما امن است و به‌محض اتصال ذخیره می‌شود.', 'error');
          }
        });
      }

      const logoutBtn = document.getElementById('logoutAccountBtn');
      if (logoutBtn) logoutBtn.addEventListener('click', handleAccountLogout);

      const expBtn = document.getElementById('exportBackupBtn');
      if (expBtn) expBtn.addEventListener('click', exportProgressBackupFile);
      const impBtn = document.getElementById('importBackupBtn');
      if (impBtn) impBtn.addEventListener('click', triggerImportProgressBackupFile);

      const refRepBtn = document.getElementById('refreshAdminReportsBtn');
      if (refRepBtn) refRepBtn.addEventListener('click', fetchAdminImageReports);

      modalRoot.querySelectorAll('[data-admin-open-word]').forEach((b) => {
        b.addEventListener('click', () => {
          const wid = b.dataset.adminOpenWord;
          view.modalType = null;
          openWordDetailModal(wid);
        });
      });
      return;
    }

    // B. Logged-out Simple 2-Field Login / Register Sheet
    const isReg = authState.authTab !== 'login';
    modalRoot.innerHTML = `
      <div class="modal-backdrop" id="modalBackdrop">
        <div class="apple-sheet auth-sheet" role="dialog" aria-modal="true" aria-label="ورود یا ثبت‌نام">
          <div class="sheet-drag-handle"></div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <h3 style="font-size:1.14rem; font-weight:800;">☁️ ذخیرهٔ دائمی پیشرفت مطالعه</h3>
            <button type="button" class="icon-circle-btn" id="closeModalBtn" aria-label="بستن">✕</button>
          </div>

          <div class="auth-mode-tabs" role="tablist">
            <button type="button" class="auth-mode-tab ${isReg ? 'active' : ''}" data-auth-tab="register">
              ✨ ساخت حساب جدید
            </button>
            <button type="button" class="auth-mode-tab ${!isReg ? 'active' : ''}" data-auth-tab="login">
              🔑 ورود به حساب قبلی
            </button>
          </div>

          <div class="auth-warning-callout" id="authNoRecoveryWarning">
            ⚠️ <strong>تأکید بسیار مهم: نام کاربری و رمز عبور خود را فراموش نکنید!</strong><br/>
            چون هیچ شماره تلفن یا ایمیلی از شما نمی‌گیریم، <strong>اگر نام کاربری یا رمزتان یادتان برود به هیچ وجه قابل بازیابی نیست.</strong> لطفاً بلافاصله آن را یادداشت یا در مرورگر ذخیره کنید.
          </div>

          ${bannerHtml}

          <form id="cognitoAuthForm" autocomplete="on">
            <div class="auth-field-group">
              <label class="auth-field-label" for="authUsernameInput">
                <span>نام کاربری (انگلیسی)</span>
                <span style="font-size:0.72rem; color:var(--text-tertiary); font-weight:600;">مثلاً: ali_1405</span>
              </label>
              <input
                type="text"
                id="authUsernameInput"
                name="username"
                class="auth-input-ltr"
                placeholder="username"
                autocomplete="username"
                autocapitalize="none"
                spellcheck="false"
                maxlength="32"
                required
              />
            </div>

            <div class="auth-field-group">
              <label class="auth-field-label" for="authPasswordInput">
                <span>رمز عبور</span>
                <span style="font-size:0.72rem; color:var(--text-tertiary); font-weight:600;">حداقل ۴ کاراکتر</span>
              </label>
              <div class="auth-pwd-wrap">
                <input
                  type="password"
                  id="authPasswordInput"
                  name="password"
                  class="auth-input-ltr"
                  placeholder="••••••"
                  autocomplete="${isReg ? 'new-password' : 'current-password'}"
                  maxlength="128"
                  required
                />
                <button type="button" class="auth-pwd-toggle" id="toggleAuthPwdVis" title="نمایش / مخفی کردن رمز" aria-label="نمایش رمز">👁️</button>
              </div>
            </div>

            <button type="submit" class="apple-btn-primary" id="submitAuthFormBtn" style="width:100%; justify-content:center; padding:13px 18px; font-size:0.94rem; border-radius:13px; margin-top:4px;">
              ${isReg ? '✓ ثبت‌نام و ذخیرهٔ دائمی پیشرفت من' : '✓ ورود و بارگذاری پیشرفت من'}
            </button>
          </form>

          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px; padding-top:12px; border-top:1px solid var(--border-hairline);">
            <button type="button" class="apple-btn-secondary" id="exportBackupGuestBtn" style="flex:1; justify-content:center; padding:7px 10px; font-size:0.74rem;">
              📥 دانلود پشتیبان پیشرفت فعلی
            </button>
            <button type="button" class="apple-btn-secondary" id="importBackupGuestBtn" style="flex:1; justify-content:center; padding:7px 10px; font-size:0.74rem;">
              📤 بازیابی از فایل پشتیبان
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('closeModalBtn').addEventListener('click', closeActiveModal);
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeActiveModal();
    });

    const expGuestBtn = document.getElementById('exportBackupGuestBtn');
    if (expGuestBtn) expGuestBtn.addEventListener('click', exportProgressBackupFile);
    const impGuestBtn = document.getElementById('importBackupGuestBtn');
    if (impGuestBtn) impGuestBtn.addEventListener('click', triggerImportProgressBackupFile);

    modalRoot.querySelectorAll('[data-auth-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const uVal = (document.getElementById('authUsernameInput') || {}).value || '';
        authState.authTab = tabBtn.dataset.authTab;
        renderAuthModalDom();
        const nextInp = document.getElementById('authUsernameInput');
        if (nextInp) {
          nextInp.value = uVal;
          nextInp.focus();
        }
      });
    });

    const pwdInp = document.getElementById('authPasswordInput');
    const visBtn = document.getElementById('toggleAuthPwdVis');
    if (pwdInp && visBtn) {
      visBtn.addEventListener('click', () => {
        pwdInp.type = pwdInp.type === 'password' ? 'text' : 'password';
      });
    }

    const uInp = document.getElementById('authUsernameInput');
    if (uInp) uInp.focus();

    const form = document.getElementById('cognitoAuthForm');
    if (form) {
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const rawUser = (document.getElementById('authUsernameInput') || {}).value || '';
        const rawPass = (document.getElementById('authPasswordInput') || {}).value || '';
        const submitBtn = document.getElementById('submitAuthFormBtn');

        const showFormError = (msg) => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = isReg ? '✓ ثبت‌نام و ذخیرهٔ دائمی پیشرفت من' : '✓ ورود و بارگذاری پیشرفت من';
          }
          const banner = document.getElementById('authModalBanner');
          if (banner) {
            banner.className = 'auth-msg-banner is-error';
            banner.style.display = 'block';
            banner.textContent = msg;
          }
        };

        const preCheck = validateClientCredentials(rawUser, rawPass, isReg);
        if (!preCheck.ok) {
          showFormError(preCheck.error);
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = '⏳ در حال ارتباط با سرور...';
        }

        const route = isReg ? '/api/auth/register' : '/api/auth/login';
        const guestPayload = !authState.stateOwner && hasMeaningfulProgress(userState) ? userState : null;
        const cachedForUser = await loadPerUserLocalCacheAsync(rawUser.trim());
        const combinedClientState = cachedForUser
          ? (guestPayload ? mergeUserStatesClient(cachedForUser, guestPayload) : cachedForUser)
          : guestPayload;

        const reqBody = isReg
          ? { username: rawUser.trim(), password: rawPass, state: userState }
          : { username: rawUser.trim(), password: rawPass, guestState: combinedClientState };

        const applyAuthSuccess = (resObj, isLocalFallback) => {
          authState.token = resObj.token;
          authState.user = { username: resObj.user.username, isAdmin: Boolean(resObj.user.isAdmin) };
          authState.stateOwner = normalizeDigitsAsciiClient(resObj.user.username).toLowerCase();
          authState.dirty = false;
          authState.localVaultOnly = Boolean(isLocalFallback);
          authState.dirtyEntityKeys.clear();
          authState.lastSavedAt = Date.now();
          authState.justRegisteredCreds = isReg ? { username: resObj.user.username, password: preCheck.password } : null;
          persistAuthMeta();

          if (resObj.state) {
            hydrateUserStateInPlace(resObj.state);
            saveState({ fromServerSync: true });
            applyTheme();
          }

          if (!isLocalFallback && isAdminUser()) {
            syncAiQueueFromServer(true);
            fetchAdminImageReports();
          }

          if (isReg) {
            render();
            if (isLocalFallback) {
              renderAuthModalDom(
                '✓ حساب و تمام پیشرفت شما در حافظهٔ دائمی این دستگاه ذخیره شد (برای انتقال به دستگاه دیگر می‌توانید فایل پشتیبان هم دانلود کنید).',
                'success'
              );
            }
            showCognitoToast(`✓ خوش آمدید ${resObj.user.username}! پیشرفت شما ذخیره شد.`);
          } else {
            closeActiveModal();
            render();
            showCognitoToast(`✓ خوش آمدید ${resObj.user.username}! اطلاعات شما بازیابی شد.`);
          }
        };

        try {
          let resp = null;
          for (let attempt = 0; attempt < 3; attempt++) {
            if (attempt > 0) {
              if (submitBtn) submitBtn.textContent = '⏳ سرور ابری در حال بیدار شدن است...';
              await new Promise((r) => setTimeout(r, attempt * 1500));
            }
            resp = await fetch(buildApiUrl(route), {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain;charset=UTF-8', Accept: 'application/json' },
              body: JSON.stringify(reqBody),
            });
            if (resp.status !== 502 && resp.status !== 503 && resp.status !== 504) break;
          }

          const ctype = (resp.headers.get('content-type') || '').toLowerCase();
          const isJsonResp = ctype.includes('application/json');
          const data = isJsonResp ? await resp.json().catch(() => ({})) : {};

          // Static CDN host (e.g. GitHub Pages 404/405 HTML before cloud backend URL is wired) -> durable local vault fallback!
          if (!isJsonResp && (resp.status === 404 || resp.status === 405 || resp.status === 501)) {
            const localRes = await localVaultRegisterOrLogin(
              isReg,
              rawUser,
              rawPass,
              isReg ? userState : combinedClientState
            );
            if (!localRes.ok) {
              showFormError(localRes.error);
              return;
            }
            applyAuthSuccess(localRes, true);
            return;
          }

          if (!resp.ok || !data.ok) {
            showFormError(data.error || 'خطا در برقراری ارتباط با سرور.');
            return;
          }

          applyAuthSuccess(data, false);
        } catch (_) {
          // Offline / unreachable network -> durable local vault fallback so user progress is NEVER stranded!
          const localRes = await localVaultRegisterOrLogin(
            isReg,
            rawUser,
            rawPass,
            isReg ? userState : combinedClientState
          );
          if (localRes.ok) {
            applyAuthSuccess(localRes, true);
            return;
          }
          showFormError(localRes.error || 'عدم دسترسی به سرور؛ لطفاً اتصال اینترنت را بررسی کنید (پیشرفت شما در مرورگر محفوظ است).');
        }
      });
    }
  }

  // ==========================================================================
  // Bootstrapping, History PopState Listener & Keyboard Shortcuts
  // ==========================================================================
  function init() {
    indexAllData();
    applyTheme();

    // Durable tab-close / backgrounding / reconnect cloud flush hooks
    const flushIfDirty = () => {
      if (authState.dirty && authState.token && authState.user) {
        pushStateToCloudNow({ keepalive: true });
      }
    };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flushIfDirty();
    });
    window.addEventListener('pagehide', flushIfDirty);
    window.addEventListener('beforeunload', flushIfDirty);
    window.addEventListener('online', () => {
      if (authState.dirty && authState.token && authState.user) {
        pushStateToCloudNow({ keepalive: false });
      }
    });

    // Multi-tab conflict-free state synchronization & logout isolation across open browser tabs
    window.addEventListener('storage', (ev) => {
      if (!ev) return;
      if (ev.key === AUTH_STORAGE_KEY && ev.newValue) {
        const nextAuth = loadAuthSessionMeta();
        if (authState.user && !nextAuth.user) {
          authState.token = '';
          authState.user = null;
          authState.stateOwner = null;
          authState.dirty = false;
          authState.localVaultOnly = false;
          authState.dirtyEntityKeys.clear();
          const keepTheme = userState.theme;
          const cleanNext = safeCloneDefaultState();
          cleanNext.theme = keepTheme;
          hydrateUserStateInPlace(cleanNext);
          syncNavbarAuthButtonDom();
          if (!view.leitnerStudying && !view.modalType) render();
        }
        return;
      }
      if (ev.key === STORAGE_KEY && ev.newValue) {
        try {
          const incoming = JSON.parse(ev.newValue);
          const latestAuth = loadAuthSessionMeta();
          if (latestAuth.stateOwner !== authState.stateOwner) {
            authState.token = latestAuth.token;
            authState.user = latestAuth.user;
            authState.stateOwner = latestAuth.stateOwner;
            authState.dirty = latestAuth.dirty;
            authState.localVaultOnly = latestAuth.localVaultOnly;
            authState.dirtyEntityKeys.clear();
            hydrateUserStateInPlace(incoming);
            applyTheme();
            syncNavbarAuthButtonDom();
            if (!view.leitnerStudying && !view.modalType) render();
            return;
          }
          const merged = mergeUserStatesClient(userState, incoming);
          if (JSON.stringify(merged) !== JSON.stringify(userState)) {
            hydrateUserStateInPlace(merged);
            applyTheme();
            if (!view.leitnerStudying && !view.modalType && !(view.tab === 'exams' && view.activeSectionId)) {
              render();
            } else {
              syncTopNavDueBadges();
            }
          }
        } catch (_) {}
      }
    });

    // Global capture-phase listener: marks lazy-loaded .square-glass-media frames ready once decoded
    const handleGlobalImgDone = (ev) => {
      const t = ev.target;
      if (t && t.tagName === 'IMG' && t.classList && t.classList.contains('sgm-main-img')) {
        const wrap = t.closest('.square-glass-media');
        if (wrap) wrap.classList.add('is-loaded');
      }
    };
    document.addEventListener('load', handleGlobalImgDone, true);
    document.addEventListener('error', handleGlobalImgDone, true);

    // Global Event Delegation for pronunciation, word modals, Konkoor jumps, auth & image reports
    document.addEventListener('click', (ev) => {
      if (!ev.target || typeof ev.target.closest !== 'function') return;

      const imgRepBtn = ev.target.closest('[data-img-report]');
      if (imgRepBtn) {
        ev.stopPropagation();
        ev.preventDefault();
        toggleImageUnrelatedReport(imgRepBtn.dataset.imgReport);
        return;
      }

      const aiTickBtn = ev.target.closest('[data-ai-img-tick]');
      if (aiTickBtn) {
        ev.stopPropagation();
        ev.preventDefault();
        toggleAiImgTick(aiTickBtn.dataset.aiImgTick);
        return;
      }

      const authOpenBtn = ev.target.closest('[data-open-auth]');
      if (authOpenBtn) {
        ev.stopPropagation();
        ev.preventDefault();
        openAuthModal(authOpenBtn.dataset.openAuth);
        return;
      }

      const contactOpenBtn = ev.target.closest('[data-open-contact]');
      if (contactOpenBtn) {
        ev.stopPropagation();
        ev.preventDefault();
        openContactModal();
        return;
      }

      const copyTgBtn = ev.target.closest('[data-copy-telegram]');
      if (copyTgBtn) {
        ev.stopPropagation();
        ev.preventDefault();
        copyTelegramHandle(copyTgBtn.dataset.copyTelegram, copyTgBtn);
        return;
      }

      const modalLearnBtn = ev.target.closest('[data-modal-learning]');
      if (modalLearnBtn) {
        ev.stopPropagation();
        const [wid, act] = modalLearnBtn.dataset.modalLearning.split('::');
        setWordLearningStatusFromModal(wid, act === 'know');
        updateBackgroundAfterModalLearnChange(wid);
        renderWordDetailModalDom(wid, true);
        return;
      }

      const speakBtn = ev.target.closest('[data-speak]');
      if (speakBtn) {
        speakWord(speakBtn.dataset.speak, ev);
        return;
      }

      const jumpBtn = ev.target.closest('[data-modal-jump]');
      if (jumpBtn) {
        ev.stopPropagation();
        const [yr, secId, qNumRaw] = jumpBtn.dataset.modalJump.split('::');
        if (!findSection(Number(yr), secId)) return;
        openSection(Number(yr), secId, qNumRaw ? Number(qNumRaw) : null);
        return;
      }

      const goQuizBtn = ev.target.closest('[data-go-quiz-year]');
      if (goQuizBtn) {
        ev.stopPropagation();
        const rawYr = goQuizBtn.dataset.goQuizYear;
        view.leitnerStudying = false;
        view.leitnerSession = null;
        view.tab = 'quiz';
        if (rawYr && rawYr !== 'all' && !isNaN(Number(rawYr))) {
          const yr = Number(rawYr);
          if (!userState.vocabYearQuiz.sessions[yr]) {
            const wasChecked = Boolean(userState.vocabYearQuiz.completed[yr] && userState.vocabYearQuiz.completed[yr].checked);
            createYearQuizSession(yr, wasChecked);
          }
          view.quizYear = yr;
        } else {
          view.quizYear = null;
        }
        pushRoute(true);
        render();
        return;
      }

      const revealBtn = ev.target.closest('#revealLeitnerBtn, #floatingRevealBtn');
      if (revealBtn) {
        ev.stopPropagation();
        view.leitnerRevealed = true;
        updateLeitnerStudyInPlace(false);
        return;
      }

      const ansBtn = ev.target.closest('[data-leitner-ans]');
      if (ansBtn) {
        ev.stopPropagation();
        const [wid, yn] = ansBtn.dataset.leitnerAns.split('::');
        recordLeitnerSessionAnswer(wid, yn === 'yes');
        return;
      }

      const prevBtn = ev.target.closest('#leitnerPrevBtn, #leitnerBackFromDoneBtn');
      if (prevBtn) {
        ev.stopPropagation();
        if (!prevBtn.disabled) leitnerGoPrev();
        return;
      }

      const nextBtn = ev.target.closest('#leitnerNextBtn');
      if (nextBtn) {
        ev.stopPropagation();
        if (!nextBtn.disabled) leitnerGoNext();
        return;
      }

      const exitStudyBtn = ev.target.closest('#exitLeitnerStudyBtn, [data-exit-leitner-study]');
      if (exitStudyBtn) {
        ev.stopPropagation();
        view.leitnerStudying = false;
        view.leitnerRevealed = false;
        view.leitnerSession = null;
        render();
        return;
      }

      const wordEl = ev.target.closest('[data-open-word]');
      if (wordEl) {
        ev.stopPropagation();
        openWordDetailModal(wordEl.dataset.openWord);
      }
    });

    if (!window.location.hash) {
      window.history.replaceState({ depth: 0 }, '', '#/exams');
    } else {
      applyHashToView(window.location.hash);
    }

    window.addEventListener('popstate', (ev) => {
      isHandlingPopState = true;
      if (ev.state && typeof ev.state.depth === 'number') {
        internalHistoryDepth = ev.state.depth;
      } else {
        internalHistoryDepth = Math.max(0, internalHistoryDepth - 1);
      }
      applyHashToView(window.location.hash || '#/exams');
      render();
      isHandlingPopState = false;
    });

    // Both Desktop Segmented Tabs & Mobile Bottom Tab Bar
    document.querySelectorAll('.seg-btn, .mob-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetTab = btn.dataset.tab;
        if (!targetTab) return;
        if (targetTab !== 'vocab') {
          view.leitnerStudying = false;
          view.leitnerSession = null;
        }
        if (targetTab === 'vocab' && view.tab !== 'vocab') {
          view.vocabMode = 'leitner';
          view.leitnerStudying = false;
          view.leitnerSession = null;
          view.leitnerRevealed = false;
        } else if (targetTab === 'vocab' && view.tab === 'vocab' && view.leitnerStudying) {
          view.leitnerStudying = false;
          view.leitnerSession = null;
          view.leitnerRevealed = false;
        }
        if (targetTab === 'quiz' && view.tab === 'quiz' && view.quizYear) {
          view.quizYear = null;
        }
        view.tab = targetTab;
        if (targetTab === 'tips' && view.tipsMode === 'topic') {
          view.tipsMode = 'browse';
          view.activeTipId = null;
        }
        view.modalType = null;
        view.modalPayload = null;
        pushRoute(true);
        render();
      });
    });

    const goHome = () => {
      view.tab = 'exams';
      view.selectedYear = null;
      view.activeSectionId = null;
      view.modalType = null;
      pushRoute(true);
      render();
    };
    const brandBtn = document.getElementById('brandHomeBtn');
    if (brandBtn) {
      brandBtn.addEventListener('click', goHome);
      brandBtn.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          goHome();
        }
      });
    }

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        userState.theme = userState.theme === 'dark' ? 'light' : 'dark';
        markEntityUpdated('pref:theme');
        applyTheme();
        saveState();
      });
    }

    const spotBtn = document.getElementById('openSpotlightBtn');
    if (spotBtn) spotBtn.addEventListener('click', openSpotlightModal);

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSpotlightModal();
        return;
      }
      if (e.key === 'Escape' && view.modalType) {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeActiveModal();
      }
    });

    render();
    bootstrapAuthAndCloudSync();
    syncAiQueueFromServer(true);
  }

  const cognitoPublicApi = {
    view,
    authState,
    aiQueueState,
    isAdminUser,
    mergeUserStatesClient,
    pushStateToCloudNow,
    bootstrapAuthAndCloudSync,
    openAuthModal,
    openContactModal,
    openSpotlightModal,
    copyTelegramHandle,
    toggleImageUnrelatedReport,
    getFilteredVocab,
    getVocabPoolForDomain,
    getWordLeitnerRecord,
    normalizeLeitnerRecord,
    handleInitialEncounter,
    handleLeitnerReview,
    setWordLearningStatusFromModal,
    startLeitnerDirectSession,
    syncAiQueueFromServer,
    toggleAiImgTick,
    renderDomainBadgeHtml,
    renderVocabHub,
    render,
  };
  Object.defineProperty(cognitoPublicApi, 'userState', {
    get: () => userState,
    set: (nextVal) => hydrateUserStateInPlace(nextVal),
    enumerable: true,
  });
  window.Cognito = cognitoPublicApi;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
