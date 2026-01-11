type Mail = {
  uid: number;
  subject: string;
  from: string;
  to: string;
  date: string;
  html?: string;
  text?: string;
};

export default async function MailPage({
  params,
}: {
  params: Promise<{ uid: string }>;
}) {
  const { uid } = await params;
  console.log("Fetching mail with UID:", uid);
  const res = await fetch(`http://localhost:8080/mail/${uid}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to load mail");
  }

  const mail: Mail = await res.json();
  console.log("Fetch response status:", mail);

  return (
    <div style={{ padding: 20 }}>
      <h2>{mail.subject}</h2>

      <div style={{ marginBottom: 12, color: "#555" }}>
        <div>
          <strong>From:</strong> {mail.from}
        </div>
        <div>
          <strong>To:</strong> {mail.to}
        </div>
        <div>
          <strong>Date:</strong> {new Date(mail.date).toLocaleString()}
        </div>
      </div>

      <hr />

      <div style={{ marginTop: 20 }}>
        {mail.html ? (
          <div dangerouslySetInnerHTML={{ __html: mail.html }} />
        ) : (
          <pre>{mail.text}</pre>
        )}
      </div>
    </div>
  );
}
