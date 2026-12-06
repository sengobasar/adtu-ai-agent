import useScrollActiveItemIntoView from "@/hooks/useScrollActiveItemIntoView";
import Workspace from "@/models/workspace";
import paths from "@/utils/paths";
import showToast from "@/utils/toast";
import {
  ArrowCounterClockwise,
  DotsThree,
  PencilSimple,
  Trash,
  X,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function ThreadItem({
  idx,
  activeIdx,
  isActive,
  workspace,
  thread,
  onRemove,
  toggleMarkForDeletion,
  hasNext,
  ctrlPressed = false,
}) {
  // Keep these props for compatibility with existing ThreadContainer calls.
  void idx;
  void activeIdx;
  void hasNext;

  const { slug: urlSlug, threadSlug = null } = useParams();
  const workspaceSlug = workspace?.slug ?? urlSlug;
  const optionsContainer = useRef(null);
  const [showOptions, setShowOptions] = useState(false);
  const linkTo = thread.virtual
    ? "/"
    : !thread.slug
      ? paths.workspace.chat(workspaceSlug)
      : paths.workspace.thread(workspaceSlug, thread.slug);
  const formattedTime = formatThreadTime(thread);

  const { ref } = useScrollActiveItemIntoView({
    isActive,
    behavior: "instant",
    block: "center",
  });
  return (
    <div className="w-full relative" role="listitem">
      <div
        className={`group/thread relative flex w-full items-start justify-between rounded-xl border px-3.5 py-3 shadow-sm transition-all ${isActive ? "bg-[#EEF0F8] border-[#1E2A5E]/70" : "bg-white border-gray-200/70 hover:shadow-md"}`}
      >
        {thread.deleted ? (
          <div className="flex min-h-6 w-full items-center justify-between pr-7">
            <p className="truncate text-sm italic text-gray-500">
              deleted thread
            </p>
            {ctrlPressed && (
              <button
                type="button"
                className="rounded-full border-none p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                onClick={() => toggleMarkForDeletion(thread.id)}
              >
                <ArrowCounterClockwise
                  className="text-gray-500 hover:text-gray-800"
                  size={18}
                />
              </button>
            )}
          </div>
        ) : (
          <Link
            ref={ref}
            to={linkTo}
            data-tooltip-id="workspace-thread-name"
            data-tooltip-content={thread.name}
            className="w-full min-w-0 pr-7"
            aria-current={isActive ? "page" : ""}
          >
            <div className="flex items-center justify-between gap-x-2">
              <p className="truncate text-[15px] font-medium text-gray-900">
                {thread.name}
              </p>
              {(isActive || formattedTime) && (
                <span className="flex shrink-0 items-center gap-x-1 text-xs text-gray-500">
                  {isActive && (
                    <>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1E2A5E]" />
                      <span>Active</span>
                    </>
                  )}
                  {formattedTime && <span>{formattedTime}</span>}
                </span>
              )}
            </div>
            {(thread.description || thread.preview) && (
              <p className="mt-1 truncate text-xs text-gray-500">
                {thread.description || thread.preview}
              </p>
            )}
          </Link>
        )}
        {!!thread.slug && !thread.deleted && !thread.virtual && (
          <div
            ref={optionsContainer}
            className="absolute bottom-2 right-2 flex items-center"
          >
            {ctrlPressed ? (
              <button
                type="button"
                className="rounded-full border-none p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                onClick={() => toggleMarkForDeletion(thread.id)}
              >
                <X
                  className="text-gray-500 hover:text-gray-800"
                  weight="bold"
                  size={18}
                />
              </button>
            ) : (
              <div className="flex w-fit items-center gap-x-1 md:invisible md:group-hover/thread:visible md:group-focus-within/thread:visible">
                <button
                  type="button"
                  className="rounded-full border-none p-1 hover:bg-gray-100"
                  onClick={() => setShowOptions(!showOptions)}
                  aria-label="Thread options"
                >
                  <DotsThree
                    className="text-gray-500 hover:text-gray-800"
                    size={25}
                  />
                </button>
              </div>
            )}
            {showOptions && (
              <OptionsMenu
                containerRef={optionsContainer}
                workspace={workspace}
                thread={thread}
                onRemove={onRemove}
                close={() => setShowOptions(false)}
                currentThreadSlug={threadSlug}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function formatThreadTime(thread) {
  const timestamp = thread?.lastUpdatedAt ?? thread?.createdAt;
  if (!timestamp) return null;

  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return null;

  const now = new Date();
  const dateStart = Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
  const todayStart = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const dayDifference = Math.round((todayStart - dateStart) / 86_400_000);

  if (dayDifference === 0) {
    return new Intl.DateTimeFormat(undefined, {
      hour: "numeric",
      minute: "2-digit",
    }).format(date);
  }
  if (dayDifference === 1) return "Yesterday";
  if (dayDifference > 1 && dayDifference < 7)
    return `${dayDifference} days ago`;

  return new Intl.DateTimeFormat(undefined, { dateStyle: "short" }).format(
    date
  );
}

function OptionsMenu({
  containerRef,
  workspace,
  thread,
  onRemove,
  close,
  currentThreadSlug,
}) {
  const navigate = useNavigate();
  const menuRef = useRef(null);

  // Ref menu options
  const outsideClick = (e) => {
    if (!menuRef.current) return false;
    if (
      !menuRef.current?.contains(e.target) &&
      !containerRef.current?.contains(e.target)
    )
      close();
    return false;
  };

  const isEsc = (e) => {
    if (e.key === "Escape" || e.key === "Esc") close();
  };

  function cleanupListeners() {
    window.removeEventListener("click", outsideClick);
    window.removeEventListener("keyup", isEsc);
  }
  // end Ref menu options

  useEffect(() => {
    function setListeners() {
      if (!menuRef?.current || !containerRef.current) return false;
      window.document.addEventListener("click", outsideClick);
      window.document.addEventListener("keyup", isEsc);
    }

    setListeners();
    return cleanupListeners;
  }, [menuRef.current, containerRef.current]);

  const renameThread = async () => {
    const name = window
      .prompt("What would you like to rename this thread to?")
      ?.trim();
    if (!name || name.length === 0) {
      close();
      return;
    }

    const { message } = await Workspace.threads.update(
      workspace.slug,
      thread.slug,
      { name }
    );
    if (!!message) {
      showToast(`Thread could not be updated! ${message}`, "error", {
        clear: true,
      });
      close();
      return;
    }

    thread.name = name;
    close();
  };

  const handleDelete = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete this thread? All of its chats will be deleted. You cannot undo this."
      )
    )
      return;
    const success = await Workspace.threads.delete(workspace.slug, thread.slug);
    if (!success) {
      showToast("Thread could not be deleted!", "error", { clear: true });
      return;
    }
    if (success) {
      showToast("Thread deleted successfully!", "success", { clear: true });
      onRemove(thread.id);
      // Redirect if deleting the active thread. Use router navigation so
      // ActiveGenerationGuard can intercept if a response is generating.
      if (currentThreadSlug === thread.slug) {
        navigate(paths.workspace.chat(workspace.slug));
      }
      return;
    }
  };

  return (
    <div
      ref={menuRef}
      className="absolute w-fit z-[20] top-[25px] right-[10px] bg-white border border-gray-200 rounded-lg p-1 shadow-md"
    >
      <button
        onClick={renameThread}
        type="button"
        className="w-full rounded-md flex items-center p-2 gap-x-2 hover:bg-gray-100 text-gray-800"
      >
        <PencilSimple size={18} />
        <p className="text-sm">Rename</p>
      </button>
      <button
        onClick={handleDelete}
        type="button"
        className="w-full rounded-md flex items-center p-2 gap-x-2 hover:bg-red-50 text-gray-800 hover:text-red-700"
      >
        <Trash size={18} />
        <p className="text-sm">Delete Thread</p>
      </button>
    </div>
  );
}
