import Workspace from "@/models/workspace";
import paths from "@/utils/paths";
import showToast from "@/utils/toast";
import { Plus, CircleNotch, Trash } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import ThreadItem from "./ThreadItem";
import { useNavigate, useParams } from "react-router-dom";
import useHoverMetaKey from "./hooks";
export const THREAD_RENAME_EVENT = "renameThread";
export const THREAD_FORK_EVENT = "forkToThread";

export default function ThreadContainer({
  workspace,
  isVirtualThread = false,
}) {
  const navigate = useNavigate();
  const { threadSlug = null } = useParams();
  const [threads, setThreads] = useState([]);
  const [defaultThreadHasChats, setDefaultThreadHasChats] = useState(false);
  const [loading, setLoading] = useState(true);
  const { containerRef, ctrlPressed } = useHoverMetaKey(setThreads, !loading);

  useEffect(() => {
    const chatHandler = (event) => {
      const { threadSlug, newName } = event.detail;
      setThreads((prevThreads) =>
        prevThreads.map((thread) => {
          if (thread.slug === threadSlug) {
            return { ...thread, name: newName };
          }
          return thread;
        })
      );
    };

    window.addEventListener(THREAD_RENAME_EVENT, chatHandler);

    return () => {
      window.removeEventListener(THREAD_RENAME_EVENT, chatHandler);
    };
  }, []);

  // Handle new fork events from chat actions. Forking navigates via the router
  // now, so a blocked/cancelled navigation would otherwise leave the new thread
  // missing from this list until the next refetch.
  useEffect(() => {
    const forkHandler = () => {
      if (!workspace?.slug) return;
      Workspace.threads
        .all(workspace.slug)
        .then(({ threads }) => setThreads(threads))
        .catch((e) => console.error(e));
    };

    window.addEventListener(THREAD_FORK_EVENT, forkHandler);
    return () => {
      window.removeEventListener(THREAD_FORK_EVENT, forkHandler);
    };
  }, [workspace?.slug]);

  useEffect(() => {
    async function fetchThreads() {
      if (!workspace.slug) return;
      const { threads, defaultThreadChatCount } = await Workspace.threads.all(
        workspace.slug
      );
      setLoading(false);
      setThreads(threads);
      setDefaultThreadHasChats(defaultThreadChatCount > 0);
    }
    fetchThreads();
  }, [workspace.slug, threadSlug]);

  const toggleForDeletion = (id) => {
    setThreads((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        return { ...t, deleted: !t.deleted };
      })
    );
  };

  const handleDeleteAll = async () => {
    const slugs = threads.filter((t) => t.deleted === true).map((t) => t.slug);
    await Workspace.threads.deleteBulk(workspace.slug, slugs);
    setThreads((prev) => prev.filter((t) => !t.deleted));

    // Only redirect if current thread is being deleted. Use router navigation
    // so ActiveGenerationGuard can intercept if a response is generating.
    if (slugs.includes(threadSlug)) {
      navigate(paths.workspace.chat(workspace.slug));
    }
  };

  function removeThread(threadId) {
    setThreads((prev) =>
      prev.map((_t) => {
        if (_t.id !== threadId) return _t;
        return { ..._t, deleted: true };
      })
    );

    // Show thread was deleted, but then remove from threads entirely so it will
    // not appear in bulk-selection.
    setTimeout(() => {
      setThreads((prev) => prev.filter((t) => !t.deleted));
    }, 500);
  }

  function getActiveThreadIdx() {
    if (isVirtualThread)
      return threads.length + (defaultThreadHasChats ? 1 : 0);
    // On a bare workspace route with no default chats, show virtual thread as active
    if (!threadSlug && !defaultThreadHasChats)
      return threads.length + (defaultThreadHasChats ? 1 : 0);
    const idx = threads.findIndex((t) => t?.slug === threadSlug);
    if (idx >= 0) return idx + (defaultThreadHasChats ? 1 : 0);
    if (!threadSlug && defaultThreadHasChats) return 0;
    return -1;
  }

  if (loading) {
    return (
      <div className="flex flex-col bg-pulse w-full h-10 items-center justify-center">
        <p className="text-xs text-gray-600 animate-pulse">
          loading threads....
        </p>
      </div>
    );
  }

  const activeThreadIdx = getActiveThreadIdx();

  // Show a virtual thread when on a bare workspace route (no threadSlug) and
  // the default thread has no chats — mimics the Home page virtual thread behavior.
  const showVirtualThread =
    isVirtualThread || (!threadSlug && !defaultThreadHasChats);

  const threadEntries = threads.map((thread, index) => ({ thread, index }));
  const todayThreads = threadEntries.filter(({ thread }) =>
    isTodayThread(thread)
  );
  const earlierThreads = threadEntries.filter(
    ({ thread }) => !isTodayThread(thread)
  );
  const hasTodayItems =
    defaultThreadHasChats || todayThreads.length > 0 || showVirtualThread;

  return (
    <div
      ref={containerRef}
      className="flex flex-col gap-y-3 mt-3"
      role="list"
      aria-label="Threads"
    >
      <NewThreadButton
        workspace={workspace}
        onNewThread={(thread) => setThreads((prev) => [...prev, thread])}
      />
      {hasTodayItems && (
        <section className="flex flex-col gap-y-2">
          <p className="px-1 pt-1 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
            TODAY
          </p>
          <div className="flex flex-col gap-y-3">
            {defaultThreadHasChats && (
              <ThreadItem
                key="default-thread"
                idx={0}
                activeIdx={activeThreadIdx}
                isActive={activeThreadIdx === 0}
                workspace={workspace}
                thread={{ slug: null, name: "default" }}
                hasNext={threads.length > 0 || showVirtualThread}
              />
            )}
            {todayThreads.map(({ thread, index }) => (
              <ThreadItem
                key={thread.slug}
                idx={index + (defaultThreadHasChats ? 1 : 0)}
                ctrlPressed={ctrlPressed}
                toggleMarkForDeletion={toggleForDeletion}
                activeIdx={activeThreadIdx}
                isActive={
                  activeThreadIdx === index + (defaultThreadHasChats ? 1 : 0)
                }
                workspace={workspace}
                onRemove={removeThread}
                thread={thread}
                hasNext={index !== threads.length - 1 || showVirtualThread}
              />
            ))}
            {showVirtualThread && (
              <ThreadItem
                key="virtual-new-thread"
                idx={activeThreadIdx}
                activeIdx={activeThreadIdx}
                isActive={true}
                workspace={workspace}
                thread={{ slug: null, name: "*New Thread", virtual: true }}
                hasNext={false}
              />
            )}
          </div>
        </section>
      )}
      {earlierThreads.length > 0 && (
        <section className="flex flex-col gap-y-2">
          <p className="px-1 pt-1 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
            EARLIER
          </p>
          <div className="flex flex-col gap-y-3">
            {earlierThreads.map(({ thread, index }) => (
              <ThreadItem
                key={thread.slug}
                idx={index + (defaultThreadHasChats ? 1 : 0)}
                ctrlPressed={ctrlPressed}
                toggleMarkForDeletion={toggleForDeletion}
                activeIdx={activeThreadIdx}
                isActive={
                  activeThreadIdx === index + (defaultThreadHasChats ? 1 : 0)
                }
                workspace={workspace}
                onRemove={removeThread}
                thread={thread}
                hasNext={index !== threads.length - 1 || showVirtualThread}
              />
            ))}
          </div>
        </section>
      )}
      <DeleteAllThreadButton
        ctrlPressed={ctrlPressed}
        threads={threads}
        onDelete={handleDeleteAll}
      />
    </div>
  );
}

function isTodayThread(thread) {
  const timestamp = thread?.lastUpdatedAt ?? thread?.createdAt;
  if (!timestamp) return false;

  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return false;
  const today = new Date();
  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

function NewThreadButton({ workspace, onNewThread }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const onClick = async () => {
    setLoading(true);
    const { thread, error } = await Workspace.threads.new(workspace.slug);
    if (!!error) {
      showToast(`Could not create thread - ${error}`, "error", { clear: true });
      setLoading(false);
      return;
    }
    // Show the new thread in the sidebar immediately - if the navigation below
    // gets blocked (ActiveGenerationGuard) and cancelled, the thread still
    // exists and remains reachable. Router navigation also ensures the guard
    // can intercept and the button never wedges in its loading state.
    onNewThread?.(thread);
    navigate(paths.workspace.thread(workspace.slug, thread.slug), {
      replace: true,
    });
    setLoading(false);
  };

  return (
    <button
      onClick={onClick}
      className="w-full flex h-[44px] items-center justify-center gap-x-2 rounded-xl bg-[#1E2A5E] text-white !text-white font-medium text-sm transition-colors hover:bg-[#2A387A]"
    >
      {loading ? (
        <CircleNotch
          weight="bold"
          size={16}
          className="animate-spin text-white !text-white"
        />
      ) : (
        <Plus size={16} weight="bold" className="text-white !text-white" />
      )}
      <span className="text-white !text-white">
        {loading ? "Starting Session..." : "New Session"}
      </span>
    </button>
  );
}

function DeleteAllThreadButton({ ctrlPressed, threads, onDelete }) {
  if (!ctrlPressed || threads.filter((t) => t.deleted).length === 0)
    return null;
  return (
    <button
      type="button"
      onClick={onDelete}
      className="w-full flex h-[40px] items-center gap-x-2 rounded-xl border border-red-100 px-3 text-sm text-red-600 transition-colors hover:bg-red-50 group"
    >
      <div className="flex w-full gap-x-2 items-center pl-4">
        <div className="bg-transparent p-2 rounded-lg h-[24px] w-[24px] flex items-center justify-center">
          <Trash
            weight="bold"
            size={14}
            className="shrink-0 text-red-500/70 group-hover:text-red-700"
          />
        </div>
        <p className="text-gray-700 text-left text-sm group-hover:text-red-700">
          Delete Selected
        </p>
      </div>
    </button>
  );
}
