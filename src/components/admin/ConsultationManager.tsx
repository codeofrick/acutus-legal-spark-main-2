import { useEffect, useState } from "react";
import {
  Trash2,
  Clock,
  CheckCircle2,
  Phone,
  Building2,
  ChevronDown,
  Inbox,
  Mail,
} from "lucide-react";
import {
  subscribeToConsultations,
  updateConsultationStatus,
  deleteConsultation,
  type ConsultationRecord,
} from "@/services/adminService";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const statusConfig = {
  new: { label: "New", icon: Inbox, className: "bg-sage/15 text-sage border-sage/30" },
  contacted: { label: "Contacted", icon: Clock, className: "bg-amber-500/15 text-amber-600 border-amber-500/30" },
  closed: { label: "Closed", icon: CheckCircle2, className: "bg-muted text-muted-foreground border-border" },
};

const ConsultationManager = () => {
  const [consultations, setConsultations] = useState<ConsultationRecord[]>([]);
  const [filter, setFilter] = useState<"all" | ConsultationRecord["status"]>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const unsub = subscribeToConsultations(setConsultations);
    return unsub;
  }, []);

  const handleStatusChange = async (id: string, status: ConsultationRecord["status"]) => {
    try {
      await updateConsultationStatus(id, status);
    } catch {
      toast({ title: "Failed to update status", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this submission permanently?")) return;
    try {
      await deleteConsultation(id);
      toast({ title: "Submission deleted" });
    } catch {
      toast({ title: "Failed to delete", variant: "destructive" });
    }
  };

  const filtered =
    filter === "all" ? consultations : consultations.filter((c) => c.status === filter);

  const counts = {
    all: consultations.length,
    new: consultations.filter((c) => c.status === "new").length,
    contacted: consultations.filter((c) => c.status === "contacted").length,
    closed: consultations.filter((c) => c.status === "closed").length,
  };

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {(["all", "new", "contacted", "closed"] as const).map((key) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`p-4 rounded-xl border text-left transition-all ${
              filter === key
                ? "border-sage bg-sage/5 shadow-sm"
                : "border-border bg-card hover:border-sage/30"
            }`}
          >
            <p className="text-2xl font-heading text-navy">{counts[key]}</p>
            <p className="text-xs text-muted-foreground capitalize mt-1">
              {key === "all" ? "Total" : key}
            </p>
          </button>
        ))}
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <Inbox className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">No submissions found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const cfg = statusConfig[item.status];
            const StatusIcon = cfg.icon;
            const isExpanded = expandedId === item.id;
            const date = item.createdAt
              ? new Date(item.createdAt.seconds * 1000).toLocaleDateString("en-NG", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "—";

            return (
              <div
                key={item.id}
                className="border border-border rounded-xl bg-card overflow-hidden"
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="w-full px-5 py-4 flex items-center gap-4 text-left hover:bg-muted/30 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-navy text-sm truncate">{item.fullName}</p>
                    <p className="text-xs text-muted-foreground truncate">{item.email}</p>
                  </div>
                  <Badge variant="outline" className={`gap-1 text-xs shrink-0 ${cfg.className}`}>
                    <StatusIcon className="w-3 h-3" />
                    {cfg.label}
                  </Badge>
                  <span className="text-xs text-muted-foreground hidden sm:block shrink-0 w-36 text-right">
                    {date}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground transition-transform ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-border pt-4 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-3 text-sm">
                      {item.phone && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="w-4 h-4" />
                          {item.phone}
                        </div>
                      )}
                      {item.company && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Building2 className="w-4 h-4" />
                          {item.company}
                        </div>
                      )}
                      {item.service && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Mail className="w-4 h-4" />
                          Service: <span className="capitalize">{item.service.replace(/-/g, " ")}</span>
                        </div>
                      )}
                    </div>

                    <div className="p-4 rounded-lg bg-muted/50 text-sm text-foreground whitespace-pre-wrap">
                      {item.message}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-muted-foreground mr-1">Status:</span>
                      {(["new", "contacted", "closed"] as const).map((s) => (
                        <button
                          key={s}
                          onClick={() => handleStatusChange(item.id, s)}
                          className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors capitalize ${
                            item.status === s
                              ? statusConfig[s].className
                              : "border-border text-muted-foreground hover:border-sage/30"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="ml-auto text-xs text-destructive/60 hover:text-destructive flex items-center gap-1 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ConsultationManager;
