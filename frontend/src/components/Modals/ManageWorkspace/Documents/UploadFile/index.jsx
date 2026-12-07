import { CloudArrowUp } from "@phosphor-icons/react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import showToast from "../../../../../utils/toast";
import { useDropzone } from "react-dropzone";
import FileUploadProgress from "./FileUploadProgress";
import MobileUploadFile from "./MobileUploadFile";
import Workspace from "../../../../../models/workspace";
import debounce from "lodash.debounce";
import { getFilesFromUploadEvent } from "../../../../../utils/folderUpload";

/**
 * Fills in a missing protocol so the user can type "example.com/docs" instead
 * of the full URL. Anything already carrying a scheme is left alone.
 * @param {string} value raw input value
 * @returns {string|null} the URL to scrape, or null if it cannot be one
 */
function withProtocol(value = "") {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const candidate = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    new URL(candidate);
    return candidate;
  } catch {
    return null;
  }
}

/**
 * @param {object} props
 * @param {ReturnType<import("../hooks/useUploadQueue").default>} props.queue
 * the upload queue shared with the picker's per-folder drop targets, so both
 * report progress in this one list.
 * @param {() => Promise<void>} props.onUploadComplete called (coalesced) once a
 * burst of file uploads settles, so the picker can hydrate in place.
 * @param {() => Promise<void>} props.onLinkScraped called after a link scrape.
 * @param {"default"|"mobile"} [props.variant="default"] - `mobile` swaps the
 * drag-and-drop zone for touch-sized buttons
 */
export default function UploadFile({
  workspace,
  queue,
  onUploadComplete,
  onLinkScraped,
  variant = "default",
}) {
  const { t } = useTranslation();
  const { ready, files, setFiles, enqueueDrop } = queue;
  const [fetchingUrl, setFetchingUrl] = useState(false);

  const handleSendLink = async (e) => {
    e.preventDefault();
    const formEl = e.target;
    const form = new FormData(formEl);
    const link = withProtocol(form.get("link"));
    if (!link) return showToast("Please enter a valid link", "error");

    setFetchingUrl(true);
    const { response, data } = await Workspace.uploadLink(workspace.slug, link);
    if (!response.ok) {
      showToast(`Error uploading link: ${data.error}`, "error");
    } else {
      await onLinkScraped();
      showToast("Link uploaded successfully", "success");
      formEl.reset();
    }
    setFetchingUrl(false);
  };

  // Uploads finish one at a time; coalesce their completions into a single
  // picker sync so a 50-file folder drop does not fire 50 refreshes.
  const syncPicker = useMemo(
    () => debounce(() => onUploadComplete?.(), 750),
    [onUploadComplete]
  );
  useEffect(() => () => syncPicker.cancel(), [syncPicker]);

  const { getRootProps, getInputProps, inputRef } = useDropzone({
    onDrop: enqueueDrop,
    disabled: !ready,
    getFilesFromEvent: getFilesFromUploadEvent,
    useFsAccessApi: false,
  });

  if (variant === "mobile")
    return (
      <MobileUploadFile
        ready={ready}
        uploads={files}
        setFiles={setFiles}
        slug={workspace.slug}
        openFilePicker={() => inputRef.current?.click()}
        inputProps={getInputProps()}
        fetchingUrl={fetchingUrl}
        onSubmitLink={handleSendLink}
        onSettled={syncPicker}
      />
    );

  return (
    <div>
      <div
        className={`w-[560px] rounded-2xl p-3 transition-colors duration-300 ${
          ready
            ? "border-dashed border-2 border-blue-300 bg-blue-50 hover:bg-blue-100 cursor-pointer transition-colors"
            : "border border-slate-200 bg-slate-100 shadow-sm cursor-not-allowed"
        }`}
        {...getRootProps()}
      >
        <input {...getInputProps()} />
        {ready === false ? (
          <div className="flex flex-col items-center justify-center h-full">
            <CloudArrowUp className="w-8 h-8 text-slate-400" />
            <div className="text-slate-800 text-sm font-semibold py-1">
              {t("connectors.upload.processor-offline")}
            </div>
            <div className="text-slate-500 text-xs font-medium py-1 px-20 text-center">
              {t("connectors.upload.processor-offline-desc")}
            </div>
          </div>
        ) : files.length === 0 ? (
          <div className="flex flex-col items-center justify-center">
            <CloudArrowUp className="w-8 h-8 text-blue-500" />
            <div className="text-slate-800 text-sm font-semibold py-1">
              {t("connectors.upload.click-upload")}
            </div>
            <div className="text-slate-500 text-xs font-medium py-1">
              {t("connectors.upload.file-types")}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 overflow-auto max-h-[180px] p-1 overflow-y-scroll no-scroll">
            {files.map((file) => (
              <FileUploadProgress
                key={file.uid}
                file={file.file}
                uuid={file.uid}
                setFiles={setFiles}
                slug={workspace.slug}
                rejected={file?.rejected}
                reason={file?.reason}
                folderName={file?.folderName}
                relativePath={file?.relativePath}
                onSettled={syncPicker}
              />
            ))}
          </div>
        )}
      </div>
      <div className="text-center text-slate-500 text-xs font-medium w-[560px] py-2">
        {t("connectors.upload.or-submit-link")}
      </div>
      <form onSubmit={handleSendLink} className="flex gap-x-2">
        <input
          disabled={fetchingUrl}
          name="link"
          // Not type="url" - that would force the user to type the protocol.
          type="text"
          inputMode="url"
          className="bg-slate-100 text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-lg p-2.5 text-sm outline-none focus:border-[#1E2A5E] block w-3/4"
          placeholder={t("connectors.upload.placeholder-link")}
          autoComplete="off"
        />
        <button
          disabled={fetchingUrl}
          type="submit"
          className="bg-[#1E2A5E] hover:bg-[#2A387A] text-white text-sm font-medium p-2.5 px-4 rounded-lg disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-wait"
        >
          {fetchingUrl
            ? t("connectors.upload.fetching")
            : t("connectors.upload.fetch-website")}
        </button>
      </form>
      <div className="mt-6 text-center text-slate-500 text-xs font-medium w-[560px]">
        {t("connectors.upload.privacy-notice")}
      </div>
    </div>
  );
}
