import Link from 'next/link';

export default async function InboxPage() {
  const res = await fetch('http://localhost:8080/mail/inbox', {
    cache: 'no-store',
  });

  const threads = await res.json();

  return (
    <div style={{ padding: 20 }}>
      <h1>Inbox</h1>

      {threads.map((thread: any) => {
        // pick latest message UID in the thread
        const lastMessage = thread.messages.at(-1);

        return (
          <Link
            key={thread.threadId}
            href={`/mail/${lastMessage.uid}`}
            style={{
              display: 'block',
              padding: 12,
              borderBottom: '1px solid #eee',
              textDecoration: 'none',
              color: 'black',
            }}
          >
            <strong>{thread.subject}</strong>
            {thread.unreadCount > 0 && (
              <span style={{ marginLeft: 8, color: 'red' }}>
                ({thread.unreadCount})
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
