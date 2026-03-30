import { useState, useEffect } from "react";
import { Trash2, Mail, Loader2, Download } from "lucide-react";
import {
  subscribeToSubscribers,
  deleteSubscriber,
  type Subscriber,
} from "@/services/subscriberService";
import { useToast } from "@/hooks/use-toast";

const SubscriberManager = () => {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const unsub = subscribeToSubscribers((subs) => {
      setSubscribers(subs);
      setLoading(false);
    });
    return unsub;
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Remove this subscriber?")) return;
    try {
      await deleteSubscriber(id);
      toast({ title: "Subscriber removed" });
    } catch {
      toast({ title: "Failed to remove", variant: "destructive" });
    }
  };

  const handleExport = () => {
    if (subscribers.length === 0) return;
    const csv = ["Email,Date Subscribed"]
      .concat(
        subscribers.map((s) => {
          const date = s.createdAt
            ? new Date(s.createdAt.seconds * 1000).toLocaleDateString()
            : "";
          return `${s.email},${date}`;
        })
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 animate-spin text-sage" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-heading text-navy">
          Subscribers ({subscribers.length})
        </h2>
        {subscribers.length > 0 && (
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:border-sage/40 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        )}
      </div>

      {subscribers.length === 0 ? (
        <div className="text-center py-16">
          <Mail className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">No subscribers yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {subscribers.map((sub) => {
            const date = sub.createdAt
              ? new Date(sub.createdAt.seconds * 1000).toLocaleDateString("en-NG", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })
              : "—";
            return (
              <div
                key={sub.id}
                className="border border-border rounded-xl bg-card p-4 flex items-center gap-4"
              >
                <div className="w-9 h-9 rounded-lg bg-sage/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-sage" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-navy text-sm truncate">{sub.email}</p>
                  <p className="text-xs text-muted-foreground">{date}</p>
                </div>
                <button
                  onClick={() => handleDelete(sub.id)}
                  className="p-2 rounded-lg hover:bg-muted/50 text-destructive/60 hover:text-destructive transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SubscriberManager;
