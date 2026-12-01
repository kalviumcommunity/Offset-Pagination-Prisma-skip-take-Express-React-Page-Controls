
import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getThreads } from "../services/threads.service";
import ThreadItem from "./ThreadItem.jsx";

export default function ThreadList() {
  // 1. Track current page
  const [page, setPage] = useState(1);

  // 2. Fetch threads using pagination
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["threads", { page }],
    queryFn: () => getThreads(page),
    placeholderData: keepPreviousData,
  });

  if (isPending) return <p className="muted">Loading threads…</p>;

  if (isError)
    return (
      <p className="error">
        Could not load threads: {error.message}
      </p>
    );

  return (
    <>
      {!data.threads || data.threads.length === 0 ? (
        <p className="muted">No threads found.</p>
      ) : (
        <ul className="threads">
          {data.threads.map((thread) => (
            <ThreadItem key={thread.id} thread={thread} />
          ))}
        </ul>
      )}

      {/* 3. Pagination buttons */}
      <div className="pagination">
        <button
          onClick={() => setPage((oldPage) => oldPage - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        <span>Page {page}</span>

        <button
          onClick={() => setPage((oldPage) => oldPage + 1)}
          disabled={!data.hasMore}
        >
          Next
        </button>
      </div>
    </>
  );
}
