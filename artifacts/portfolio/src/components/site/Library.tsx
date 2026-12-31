import { useEffect, useMemo, useState } from "react";
import { documents as staticDocuments, type DocumentItem } from "@/data/documents";
import { listAdminDocuments, resolveFileUrl, subscribe } from "@/lib/documentStore";

const SEARCH_FROM = 6;

async function openDocument(doc: DocumentItem, download: boolean): Promise<boolean> {
  // The résumé library is large, so it loads only when somebody asks for it.
  if (doc.fileUrl === "dynamic:resume") {
    const resume = await import("@/lib/generateResume");
    if (download) {
      resume.downloadResumePdf();
      return true;
    }
    const url = URL.createObjectURL(resume.generateResumePdf().output("blob"));
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    return true;
  }

  const url = await resolveFileUrl(doc.fileUrl);
  if (!url) return false;
  if (download) {
    const link = document.createElement("a");
    link.href = url;
    link.download = "";
    link.rel = "noopener noreferrer";
    link.click();
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
  if (url.startsWith("blob:")) setTimeout(() => URL.revokeObjectURL(url), 60_000);
  return true;
}

export function Library() {
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const [adminDocs, setAdminDocs] = useState(() => listAdminDocuments());

  useEffect(() => subscribe(() => setAdminDocs(listAdminDocuments())), []);

  // Entries without a file yet stay in the data and appear once a file is added.
  const documents = useMemo<DocumentItem[]>(
    () => [
      ...adminDocs
        .filter((doc) => doc.access === "public")
        .map((doc) => ({ ...doc, access: "public" as const })),
      ...staticDocuments.filter((doc) => doc.fileUrl),
    ],
    [adminDocs],
  );

  const needle = query.trim().toLowerCase();
  const visible = documents.filter((doc) =>
    `${doc.title} ${doc.description} ${doc.category}`.toLowerCase().includes(needle),
  );

  const open = async (doc: DocumentItem, download: boolean) => {
    setNotice("");
    const opened = await openDocument(doc, download).catch(() => false);
    if (!opened) setNotice(`“${doc.title}” could not be opened. Please try again.`);
  };

  return (
    <section id="documents" className="border-t border-rule bg-paper-2 py-12 lg:py-14" aria-labelledby="documents-title">
      <div className="shell grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <h2 id="documents-title" className="section-title lg:col-span-5">
          Documents
        </h2>
        <div className="lg:col-span-7">
          {documents.length > SEARCH_FROM && (
            <label className="mb-6 grid gap-2 font-semibold">
              Search documents
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="focus-mark h-12 rounded-sm border border-ink-2 bg-paper px-4 font-normal"
              />
            </label>
          )}
          <ul className="grid gap-8">
            {visible.map((doc) => (
              <li key={doc.id} className="flex flex-wrap items-center justify-between gap-6">
                <div className="max-w-[36rem]">
                  <h3 className="item-title">{doc.title}</h3>
                  <p className="mt-1 text-ink-2">{doc.description}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="btn"
                    onClick={() => void open(doc, true)}
                    data-testid={`btn-download-${doc.id}`}
                  >
                    Download {doc.type.toUpperCase()}
                  </button>
                  <button
                    type="button"
                    className="btn btn-quiet"
                    onClick={() => void open(doc, false)}
                    data-testid={`btn-view-${doc.id}`}
                  >
                    View
                  </button>
                </div>
              </li>
            ))}
          </ul>
          {visible.length === 0 && <p className="text-ink-2">No document matches that search.</p>}
          <p role="status" className="mt-4 text-ink-2 empty:hidden">
            {notice}
          </p>
        </div>
      </div>
    </section>
  );
}
