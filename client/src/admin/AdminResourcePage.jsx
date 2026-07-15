import { useMemo, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { FiEdit2, FiPlus, FiTrash2, FiUpload, FiX } from "react-icons/fi";
import AdminPageHeader from "./AdminPageHeader";
import { useAdminCollection } from "../hooks/useAdminCollection";
import { uploadVideoToCloudinary } from "../services/cloudinary";
import { uploadImageToImgBB } from "../services/imgbb";
import { buildMediaUploadMessage, compressImageFile } from "../services/mediaCompression";

function buildSchema(fields) {
  return yup.object(
    fields.reduce((schema, field) => {
      if (field.required) {
        schema[field.name] = yup.string().required(`${field.label} is required.`);
      }
      return schema;
    }, {})
  );
}

function defaultValuesFor(fields) {
  return fields.reduce((values, field) => {
    values[field.name] = field.defaultValue || "";
    return values;
  }, {});
}

export default function AdminResourcePage({
  title,
  description,
  collectionName,
  fallback,
  fields,
  columns
}) {
  const { items, createItem, updateItem, deleteItem } = useAdminCollection(collectionName, fallback);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [uploading, setUploading] = useState("");
  const [uploadFeedback, setUploadFeedback] = useState("");
  const defaultValues = useMemo(() => defaultValuesFor(fields), [fields]);
  const schema = useMemo(() => buildSchema(fields), [fields]);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm({ resolver: yupResolver(schema), defaultValues });

  const openCreate = () => {
    setEditing(null);
    reset(defaultValues);
    setFeedback("");
    setUploadFeedback("");
    setOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    reset({ ...defaultValues, ...item });
    setFeedback("");
    setUploadFeedback("");
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setEditing(null);
    setFeedback("");
    setUploadFeedback("");
  };

  const onSubmit = async (values) => {
    setFeedback("");
    try {
      if (editing?.id) {
        await updateItem(editing.id, values);
        setFeedback("Item updated.");
      } else {
        await createItem(values);
        setFeedback("Item created.");
      }
      closeModal();
    } catch (error) {
      setFeedback(error.message);
    }
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(`Delete "${item.name || item.title || item.subject || "item"}"?`);
    if (!confirmed) return;
    setFeedback("");
    try {
      await deleteItem(item.id);
      setFeedback("Item deleted.");
    } catch (error) {
      setFeedback(error.message);
    }
  };

  const handleUpload = async (field, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(field.name);
    setFeedback("");
    setUploadFeedback("");
    try {
      let fileForUpload = file;
      let compressionMessage = "";

      if (field.uploadType === "image") {
        const compressed = await compressImageFile(file);
        fileForUpload = compressed.file;
        compressionMessage = compressed.message;
        const imageUrl = await uploadImageToImgBB(fileForUpload);
        setValue(field.name, imageUrl, { shouldDirty: true, shouldValidate: true });
      }
      if (field.uploadType === "video") {
        const { videoUrl, thumbnailUrl } = await uploadVideoToCloudinary(fileForUpload);
        setValue(field.name, videoUrl, { shouldDirty: true, shouldValidate: true });
        setValue("thumbnailUrl", thumbnailUrl, { shouldDirty: true, shouldValidate: true });
      }
      setUploadFeedback(buildMediaUploadMessage(field.uploadType, compressionMessage));
    } catch (error) {
      setFeedback(error.message);
    } finally {
      setUploading("");
      event.target.value = "";
    }
  };

  return (
    <>
      <AdminPageHeader
        title={title}
        description={description}
        action={
          <button
            type="button"
            onClick={openCreate}
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-agri-green px-4 py-3 text-sm font-black text-white transition hover:bg-green-700"
          >
            <FiPlus aria-hidden="true" />
            Add New
          </button>
        }
      />

      {feedback ? <p className="mb-5 rounded-md bg-agri-field px-4 py-3 text-sm font-bold text-agri-ink">{feedback}</p> : null}

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-black uppercase tracking-[0.12em] text-slate-500">
              <tr>
                {columns.map((column) => (
                  <th key={column.key} className="px-4 py-3">
                    {column.label}
                  </th>
                ))}
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {items.map((item) => (
                <tr key={item.id} className="align-top">
                  {columns.map((column) => (
                    <td key={column.key} className="max-w-xs px-4 py-4">
                      {column.render ? column.render(item) : item[column.key] || "-"}
                    </td>
                  ))}
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-agri-blue hover:bg-sky-50"
                        title="Edit"
                      >
                        <FiEdit2 aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-red-600 hover:bg-red-50"
                        title="Delete"
                      >
                        <FiTrash2 aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-agri-ink/80 p-4" role="dialog" aria-modal="true">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="max-h-[92vh] w-full max-w-3xl overflow-auto rounded-lg bg-white shadow-soft"
          >
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <h2 className="text-xl font-black text-agri-ink">{editing ? `Edit ${title}` : `Create ${title}`}</h2>
              <button
                type="button"
                onClick={closeModal}
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200"
              >
                <FiX aria-hidden="true" />
                <span className="sr-only">Close</span>
              </button>
            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2">
              {fields.map((field) => (
                <label key={field.name} className={field.type === "textarea" ? "block sm:col-span-2" : "block"}>
                  <span className="text-sm font-bold text-agri-ink">{field.label}</span>
                  {field.type === "select" ? (
                    <select
                      {...register(field.name)}
                      className="focus-ring mt-2 h-12 w-full rounded-md border border-slate-200 px-4 text-sm"
                    >
                      <option value="">Select</option>
                      {field.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "textarea" ? (
                    <textarea
                      {...register(field.name)}
                      rows={field.rows || 4}
                      className="focus-ring mt-2 w-full rounded-md border border-slate-200 px-4 py-3 text-sm"
                    />
                  ) : (
                    <input
                      type={field.type || "text"}
                      {...register(field.name)}
                      className="focus-ring mt-2 h-12 w-full rounded-md border border-slate-200 px-4 text-sm"
                    />
                  )}
                  {field.uploadType ? (
                    <span className="mt-2 flex items-center gap-2">
                      <input
                        id={`${field.name}-upload`}
                        type="file"
                        accept={field.uploadType === "image" ? "image/*" : "video/*"}
                        onChange={(event) => handleUpload(field, event)}
                        className="sr-only"
                      />
                      <label
                        htmlFor={`${field.name}-upload`}
                        className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-md bg-agri-field px-3 py-2 text-xs font-black text-agri-green hover:bg-green-100"
                      >
                        <FiUpload aria-hidden="true" />
                        {uploading === field.name ? "Optimizing..." : "Compress & Upload"}
                      </label>
                    </span>
                  ) : null}
                  {errors[field.name] ? <span className="mt-1 block text-xs font-bold text-red-600">{errors[field.name]?.message}</span> : null}
                </label>
              ))}
            </div>

            {uploadFeedback ? (
              <p className="mx-5 mb-3 rounded-md bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
                {uploadFeedback}
              </p>
            ) : null}
            {feedback ? <p className="mx-5 rounded-md bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{feedback}</p> : null}
            <div className="flex justify-end gap-3 border-t border-slate-200 p-5">
              <button
                type="button"
                onClick={closeModal}
                className="focus-ring rounded-md border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || Boolean(uploading)}
                className="focus-ring rounded-md bg-agri-green px-4 py-2 text-sm font-black text-white transition hover:bg-green-700 disabled:opacity-60"
              >
                {isSubmitting ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
