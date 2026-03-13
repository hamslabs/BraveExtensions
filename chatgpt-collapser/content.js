'use strict';

// Pairs of {userTurn: Element, assistantTurn: Element, indicator: Element}
const pairs = [];
let toolbarInjected = false;
let debounceTimer = null;

// ---------- DOM helpers ----------

// Find the "turn container" — walk up from a role element to the article or
// nearest ancestor that visually wraps the whole turn.
function getTurnContainer(roleEl) {
  let el = roleEl.parentElement;
  while (el && el !== document.body) {
    if (
      el.tagName === 'ARTICLE' ||
      (el.dataset.testid && el.dataset.testid.startsWith('conversation-turn'))
    ) {
      return el;
    }
    el = el.parentElement;
  }
  // Fallback: use the role element itself
  return roleEl;
}

// ---------- Collapse / expand ----------

function collapse(turnEl) {
  turnEl.dataset.gptcState = 'collapsed';
  turnEl.style.display = 'none';
}

function expand(turnEl) {
  turnEl.dataset.gptcState = 'expanded';
  turnEl.style.removeProperty('display');
}

function isCollapsed(turnEl) {
  return turnEl.dataset.gptcState === 'collapsed';
}

// ---------- Indicator ----------

function updateIndicator(ind, collapsed) {
  ind.textContent = collapsed ? ' ▶' : ' ▼';
  ind.title = collapsed ? 'Click to expand response' : 'Click to collapse response';
}

// ---------- Pairing ----------

function buildPairs() {
  // Gather every element that carries a message role, in DOM order
  const roleEls = Array.from(
    document.querySelectorAll('[data-message-author-role]')
  );

  console.log('[gptc] found role elements:', roleEls.length);

  let pendingUserTurn = null;
  let pendingUserRoleEl = null;

  for (const roleEl of roleEls) {
    const role = roleEl.dataset.messageAuthorRole;
    const turn = getTurnContainer(roleEl);

    if (role === 'user') {
      pendingUserTurn = turn;
      pendingUserRoleEl = roleEl;
    } else if (role === 'assistant' && pendingUserTurn) {
      // Skip pairs we've already wired
      if (pairs.some(p => p.assistantTurn === turn)) {
        pendingUserTurn = null;
        continue;
      }

      // Skip if still streaming (very short content)
      const text = roleEl.textContent.trim();
      if (text.length < 5) {
        pendingUserTurn = null;
        continue;
      }

      // Create indicator and attach to user turn
      let ind = pendingUserTurn.querySelector('.gptc-indicator');
      if (!ind) {
        ind = document.createElement('span');
        ind.className = 'gptc-indicator';
        pendingUserTurn.appendChild(ind);
      }

      // Wire click on user turn
      if (!pendingUserTurn.dataset.gptcWired) {
        pendingUserTurn.dataset.gptcWired = 'true';
        pendingUserTurn.classList.add('gptc-prompt');

        // Closure captures the current assistantTurn ref
        ;(function (userTurn, assistantTurn, indicator) {
          userTurn.addEventListener('click', function (e) {
            // Don't steal clicks on links or buttons inside the user message
            if (e.target.closest('a, button, [role="button"]')) return;
            if (isCollapsed(assistantTurn)) {
              expand(assistantTurn);
            } else {
              collapse(assistantTurn);
            }
            updateIndicator(indicator, isCollapsed(assistantTurn));
          });
        })(pendingUserTurn, turn, ind);
      }

      collapse(turn);
      updateIndicator(ind, true);

      pairs.push({ userTurn: pendingUserTurn, assistantTurn: turn, indicator: ind });
      console.log('[gptc] paired turn', pairs.length);

      pendingUserTurn = null;
      pendingUserRoleEl = null;
    }
  }
}

// ---------- Toolbar ----------

function injectToolbar() {
  if (toolbarInjected || document.getElementById('gptc-toolbar')) {
    toolbarInjected = true;
    return;
  }
  toolbarInjected = true;

  const bar = document.createElement('div');
  bar.id = 'gptc-toolbar';

  const collapseBtn = document.createElement('button');
  collapseBtn.textContent = 'Collapse All';
  collapseBtn.addEventListener('click', () => {
    pairs.forEach(({ assistantTurn, indicator }) => {
      collapse(assistantTurn);
      updateIndicator(indicator, true);
    });
  });

  const expandBtn = document.createElement('button');
  expandBtn.textContent = 'Expand All';
  expandBtn.addEventListener('click', () => {
    pairs.forEach(({ assistantTurn, indicator }) => {
      expand(assistantTurn);
      updateIndicator(indicator, false);
    });
  });

  bar.appendChild(collapseBtn);
  bar.appendChild(expandBtn);
  document.body.appendChild(bar);
}

// ---------- Init ----------

function init() {
  buildPairs();
  injectToolbar();
}

// ---------- MutationObserver (SPA + new messages) ----------

const observer = new MutationObserver(() => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(init, 400);
});

observer.observe(document.body, { childList: true, subtree: true });

// URL change detection for SPA navigation (new conversation)
let lastUrl = location.href;
setInterval(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    // Clear tracked pairs; new page's elements are entirely new DOM nodes
    pairs.length = 0;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(init, 600);
  }
}, 500);

// Initial run
init();
