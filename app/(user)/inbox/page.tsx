import InboxCard from '../../components/InboxCard';
import { inboxMessages } from '../../constants/inboxData';

export default function InboxPage() {
  return (
    <div className="max-w-full p-4">
      <span className="text-2xl font-semibold mb-4">Inbox</span>
      
      <div className="space-y-2">
        {inboxMessages.map((message) => (
          <InboxCard
            key={message.id}
            profileSrc={message.profileSrc}
            profileAlt={message.profileAlt}
            name={message.name}
            department={message.department}
            agency={message.agency}
            messagePreview={message.messagePreview}
            timestamp={message.timestamp}
            isRead={message.isRead}
            href={message.href}
          />
        ))}
      </div>
    </div>
  );
}