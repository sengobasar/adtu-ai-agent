import React, { useState } from "react";
import Document from "@/models/document";
import {
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalPrimaryButton,
  ModalSecondaryButton,
} from "@/components/lib/Modal";

export default function NewFolderModal({ closeModal, onCreated }) {
  const [error, setError] = useState(null);
  const [folderName, setFolderName] = useState("");
  const [creating, setCreating] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError(null);
    const name = folderName.trim().replace(/^[\\/]+|[\\/]+$/g, "");
    if (!name || creating) return;
    if (/[\\/]/.test(name))
      return setError("Folder names cannot contain / or \\");

    setCreating(true);
    const { success, message } = await Document.createFolder(name);
    setCreating(false);
    if (!success) return setError(message || "Failed to create folder");
    onCreated(name);
  };

  return (
    <form onSubmit={handleCreate} className="flex flex-col gap-y-5">
      <ModalHeader title="Create New Folder" onClose={closeModal} />
      <ModalBody>
        <div>
          <label
            htmlFor="folderName"
            className="block mb-1.5 text-sm font-medium text-slate-700"
          >
            Folder Name
          </label>
          <input
            name="folderName"
            type="text"
            className="w-full h-[34px] px-3.5 text-sm rounded-lg outline-none bg-slate-100 border border-slate-200 text-slate-700 placeholder:text-slate-500 bg-white border-slate-200   focus:border-[#1E2A5E]"
            placeholder="Enter folder name"
            required={true}
            autoComplete="off"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
          />
        </div>
        {error && <p className="text-red-400 text-sm">Error: {error}</p>}
      </ModalBody>
      <ModalFooter>
        <ModalSecondaryButton onClick={closeModal} type="button">
          Cancel
        </ModalSecondaryButton>
        <ModalPrimaryButton type="submit" disabled={creating}>
          {creating ? "Creating..." : "Create Folder"}
        </ModalPrimaryButton>
      </ModalFooter>
    </form>
  );
}
