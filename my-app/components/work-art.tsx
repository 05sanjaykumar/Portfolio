import { AudioLines, CalendarDays, Check, FileText, Inbox, Mail, Mic, Phone, Sparkles, UserRound } from "lucide-react";
import type { CaseStudy } from "@/lib/data";

// Illustrative UI built from scratch. No client screenshots, call data or recordings.
function CallArt() {
  return (
    <div className="call-art">
      <div className="call-heading">
        <span className="art-icon"><Phone size={20} /></span>
        <div><strong>Outbound call</strong><small>Voice agent</small></div>
        <span className="live-dot">In call</span>
      </div>
      <svg viewBox="0 0 364 90" className="waveform">
        {Array.from({ length: 91 }, (_, i) => {
          const heights = [18, 44, 26, 12, 30, 40, 12, 24, 36, 14, 22, 42, 19];
          const h = heights[Math.floor(i / 7)] * (0.15 + 0.85 * Math.abs(Math.sin(i * 8.4) * Math.cos(i * 0.42)));
          return <path key={i} d={`M${i * 4 + 2} ${45 - h}v${h * 2}`} />;
        })}
      </svg>
      <div className="call-bottom"><AudioLines size={16} /> English + Hindi</div>
      <span className="art-pop"><Check /> Callback booked</span>
    </div>
  );
}

function ScheduleArt() {
  return (
    <div className="schedule-art">
      <span className="art-icon"><CalendarDays /></span>
      <strong>Available times</strong>
      <div><span>09:00</span><span>10:30</span><span>11:00</span></div>
      <span className="art-pop"><Check /> Appointment confirmed</span>
    </div>
  );
}

function InboxArt() {
  return (
    <div className="inbox-art">
      <div><Inbox size={19} /><strong>Priority inbox</strong><Sparkles size={16} /></div>
      {[UserRound, Mail].map((Icon, i) => (
        <div key={i}><span className="art-icon"><Icon size={18} /></span><i /></div>
      ))}
    </div>
  );
}

function FundingArt() {
  return (
    <div className="funding-art">
      <div><span className="art-icon"><Mic /></span><strong>Funding interview</strong></div>
      <div className="profile-progress">Business profile <span>6 of 6</span></div>
      <div className="profile-fields">
        {Array.from({ length: 6 }, (_, i) => <i key={i} />)}
      </div>
      <div><FileText /> Bank statements</div>
      <div><FileText /> Cap table</div>
      <span className="art-pop"><Check /> Checklist ready</span>
    </div>
  );
}

const artwork = {
  apisono: CallArt,
  pebble: FundingArt,
  mediconnect: ScheduleArt,
  skyler: InboxArt,
};

export function WorkArt({ id }: { id: CaseStudy["id"] }) {
  const Illustration = artwork[id];
  return (
    <div className={`art ${id}`} aria-hidden="true">
      <Illustration />
    </div>
  );
}
